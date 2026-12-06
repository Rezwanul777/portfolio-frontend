"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminApi, api, ApiError, getAdminProject, sessionCookie } from "@/lib/api";
import type { ActionState, Project } from "@/lib/types";
import { webUrl } from "@/lib/url";

function value(form: FormData, name: string) {
  return String(form.get(name) ?? "").trim();
}

function lines(form: FormData, name: string) {
  return value(form, name).split(/\r?\n/).map(text => text.trim()).filter(Boolean);
}

function actionError(error: unknown): ActionState {
  if (error instanceof ApiError) return { error: error.message };
  throw error;
}

export async function signIn(_state: ActionState, form: FormData): Promise<ActionState> {
  let result: { token: string };
  try {
    result = await api<{ token: string }>("auth/login", {
      method: "POST", body: { email: value(form, "email"), password: String(form.get("password") ?? "") },
    });
  } catch (error) {
    return actionError(error);
  }

  (await cookies()).set(sessionCookie, result.token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/admin",
  });
  redirect("/admin");
}

export async function signOut() {
  (await cookies()).set(sessionCookie, "", { path: "/admin", maxAge: 0 });
  redirect("/admin/login");
}

export async function saveProject(id: string | undefined, _state: ActionState, form: FormData): Promise<ActionState> {
  const links = { live: value(form, "live"), clientRepo: value(form, "clientRepo"), serverRepo: value(form, "serverRepo") };
  if (Object.values(links).some(url => url && !webUrl(url))) return { error: "Use valid http or https project links." };

  const projectPath = id ? "projects/" + encodeURIComponent(id) : "projects";
  const slug = value(form, "slug");
  if (slug && (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100)) {
    return { error: "Use a lowercase slug with letters, numbers and hyphens." };
  }
  const suggestedSlug = value(form, "title").normalize("NFKD").toLowerCase()
    .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").slice(0, 100).replace(/^-|-$/g, "");
  if (!id && !slug && !suggestedSlug) return { error: "Enter a URL slug using Latin letters or numbers." };
  const order = Number(value(form, "order") || 0);
  if (!Number.isInteger(order) || order < 0 || order > 2147483647) return { error: "Display order must be a non-negative whole number." };

  const challenges = lines(form, "challenges");
  const body = {
    title: value(form, "title"),
    ...(slug || !id ? { slug: slug || suggestedSlug } : {}),
    subtitle: value(form, "subtitle"),
    briefDescription: value(form, "briefDescription"),
    content: value(form, "content"),
    published: form.get("published") === "on",
    order,
    technologies: lines(form, "technologies").map(name => ({ name })),
    challenges,
    challengesFaced: challenges,
    futurePlans: lines(form, "futurePlans"),
    links,
  };

  try {
    const previous = id ? await getAdminProject(id) : undefined;
    const payload = {
      ...body,
      ...(previous && !slug && { slug: previous.slug }),
      technologies: body.technologies.map(tech => ({
        ...tech, fullWidth: previous?.technologies.find(item => item.name === tech.name)?.fullWidth ?? false,
      })),
    };
    const project = await adminApi<Project>(projectPath, { method: id ? "PUT" : "POST", body: payload });
    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/projects/[slug]", "page");
    revalidatePath(`/admin/projects/${project.id}`);
    if (!id) redirect(`/admin/projects/${project.id}?created=1`);
    return { success: "Project saved." };
  } catch (error) {
    return actionError(error);
  }
}

export async function uploadProjectImage(id: string, _state: ActionState, form: FormData): Promise<ActionState> {
  const image = form.get("image");
  if (!(image instanceof File) || !image.size) return { error: "Choose an image first." };
  if (image.size > 5 * 1024 * 1024) return { error: "Choose an image up to 5 MB." };
  if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(image.type)) {
    return { error: "Choose a JPEG, PNG, WebP or GIF image." };
  }

  const body = new FormData();
  body.set("image", image);
  try {
    await adminApi<Project>(`projects/${encodeURIComponent(id)}/image`, { method: "POST", body });
    revalidatePath("/");
    revalidatePath(`/admin/projects/${id}`);
    revalidatePath("/projects/[slug]", "page");
    return { success: "Project image updated." };
  } catch (error) {
    return actionError(error);
  }
}

export async function saveProfile(_state: ActionState, form: FormData): Promise<ActionState> {
  const fields = ["name", "title", "bio", "email", "phone", "location", "github", "linkedin", "website", "avatar", "resumeUrl"];
  const body = Object.fromEntries(fields.map(field => [field, value(form, field)]));
  if (["avatar", "resumeUrl"].some(field => body[field] && !webUrl(body[field], true))) {
    return { error: "Use an http or https URL, or a local path beginning with /, for the photo and résumé." };
  }

  try {
    await adminApi("profile", { method: "PUT", body });
    revalidatePath("/");
    revalidatePath("/admin/profile");
    return { success: "Profile saved." };
  } catch (error) {
    return actionError(error);
  }
}

export async function updateMessage(id: string, _form: FormData) {
  try {
    await adminApi(`messages/${encodeURIComponent(id)}/read`, { method: "PATCH" });
    revalidatePath("/admin/inbox");
  } catch (error) {
    if (error instanceof ApiError) redirect("/admin/inbox?update=failed");
    throw error;
  }
}


export async function deleteProject(id: string, _state: ActionState, form: FormData): Promise<ActionState> {
  if (form.get("confirmDelete") !== "on") return { error: "Confirm deletion before continuing." };

  try {
    await adminApi<void>(`projects/${encodeURIComponent(id)}`, { method: "DELETE" });
  } catch (error) {
    return actionError(error);
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/projects/[slug]", "page");
  redirect("/admin?deleted=1");
}
