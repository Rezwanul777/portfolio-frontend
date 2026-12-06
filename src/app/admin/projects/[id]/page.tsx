import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AdminNav } from "@/components/admin-nav";
import { ActionForm } from "@/components/action-form";
import { Input, Textarea } from "@/components/ui/input";
import { adminApi, getAdminProject } from "@/lib/api";
import { webUrl } from "@/lib/url";
import { deleteProject, saveProject, uploadProjectImage } from "../../actions";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> };

export default async function ProjectEditor({ params, searchParams }: Props) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const isNew = id === "new";
  const project = isNew ? null : await getAdminProject(id);
  if (!isNew && !project) notFound();
  if (isNew) await adminApi("auth/me");

  const save = saveProject.bind(null, project?.id);
  const image = webUrl(project?.image, true);

  return <><AdminNav /><main id="main-content" className="shell admin-page">
    <Link className="back-link" href="/admin"><ArrowLeft size={16} /> All projects</Link>
    <div className="admin-heading"><div><h1>{project ? "Edit project" : "Add project"}</h1>
      {query.created && <p role="status">Project created. You can now upload a cover image.</p>}</div></div>
    <div className="editor-grid">
      <section className="admin-card" aria-label="Project information">
        <ActionForm action={save} submit={project ? "Save project" : "Create project"}>
          <div className="form-pair">
            <label>Title<Input name="title" maxLength={100} defaultValue={project?.title} required /></label>
            <label>Slug <small>Optional for new projects</small><Input name="slug" maxLength={100} defaultValue={project?.slug} placeholder="my-project" /></label>
          </div>
          <label>Subtitle<Input name="subtitle" maxLength={100} defaultValue={project?.subtitle} /></label>
          <label>Short description<Textarea name="briefDescription" maxLength={500} defaultValue={project?.briefDescription} /></label>
          <label>Case study <small>Use the first paragraph for the engineering decision shown on the homepage.</small><Textarea name="content" className="min-h-44" maxLength={20000} defaultValue={project?.content} /></label>
          <label>Technologies <small>One per line</small><Textarea name="technologies" defaultValue={project?.technologies.map(item => item.name).join("\n")} /></label>
          <label>Challenges <small>One per line</small><Textarea name="challenges" defaultValue={project?.challenges.map(item => item.text).join("\n")} /></label>
          <label>Future plans <small>One per line</small><Textarea name="futurePlans" defaultValue={project?.futurePlans.map(item => item.text).join("\n")} /></label>
          <label>Live demo URL<Input type="url" name="live" defaultValue={project?.links?.live} /></label>
          <div className="form-pair">
            <label>Frontend repository<Input type="url" name="clientRepo" defaultValue={project?.links?.clientRepo} /></label>
            <label>Backend repository<Input type="url" name="serverRepo" defaultValue={project?.links?.serverRepo} /></label>
          </div>
          <div className="form-pair items-end">
            <label>Display order<Input type="number" name="order" step={1} min={0} defaultValue={project?.order ?? 0} /></label>
            <label className="checkbox-label"><input type="checkbox" name="published" defaultChecked={project?.published} /> Publish on portfolio</label>
          </div>
        </ActionForm>
      </section>
      <aside className="admin-card upload-card">
        <h2>Cover image</h2>
        {image && <img src={image} alt="Current project cover" width={640} height={360} />}
        {project ? <ActionForm action={uploadProjectImage.bind(null, project.id)} submit="Upload image" preserveFields={false}>
          <label>JPEG, PNG, WebP or GIF up to 5 MB<Input type="file" name="image" accept="image/jpeg,image/png,image/webp,image/gif" required /></label>
        </ActionForm> : <p>Create the project to upload a cover image.</p>}
        {project && <details className="delete-panel">
          <summary>Delete project</summary>
          <p>This permanently deletes the project and removes its public page.</p>
          <ActionForm action={deleteProject.bind(null, project.id)} submit="Permanently delete project" variant="danger">
            <label className="checkbox-label"><input type="checkbox" name="confirmDelete" required /> Delete {project.title}</label>
          </ActionForm>
        </details>}
      </aside>
    </div>
  </main></>;
}
