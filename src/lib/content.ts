import "server-only";
import { api, apiConfigured, ApiError } from "./api";
import { normalizeProject, type ApiProject, type Profile, type Project } from "./types";

const profile: Profile = {
  name: "Rezwanul Haque",
  title: "Full-Stack Web Developer",
  bio: "I build responsive web applications with React, Next.js, TypeScript, and Node.js. I enjoy turning everyday workflows into clear interfaces backed by reliable APIs and thoughtful data models.",
  email: "rezwanul.haquebd777@gmail.com",
  phone: "",
  location: "Bogura, Bangladesh",
  github: "https://github.com/Rezwanul777",
  linkedin: "https://linkedin.com/in/rezwanul-haque-b56234214",
  website: "",
  avatar: "/portrait.webp",
  resumeUrl: "",
  available: "Open to full-time and part-time roles",
};

const projects: Project[] = [
  {
    id: "hotel-rooftop", slug: "hotel-rooftop", title: "Hotel Rooftop",
    subtitle: "Full-stack hospitality website",
    briefDescription: "A responsive React frontend connected to a Node.js and Express REST API.",
    content: "Hotel Rooftop pairs a responsive React interface with an Express REST API for server-side data processing. The frontend and backend live in separate repositories, so reviewers can explore both sides of the application.",
    technologies: ["React", "Node.js", "Express", "REST API"].map(name => ({ name, fullWidth: false })),
    links: { live: "https://hotel-rooftop-frontend-hv5e.vercel.app", clientRepo: "https://github.com/Rezwanul777/hotel-rooftop-frontend", serverRepo: "https://github.com/Rezwanul777/hotel-rooftop-backend" },
    image: "", order: 1, published: true, challenges: [], futurePlans: [],
  },
  {
    id: "furniture-landing-page", slug: "furniture-landing-page", title: "Furniture Landing Page",
    subtitle: "Responsive product landing page",
    briefDescription: "A responsive furniture landing page built with React and Tailwind CSS.",
    content: "This project uses React and Tailwind CSS to present a furniture brand on a single landing page. The layout adapts across screen sizes, and the project is deployed on Vercel.",
    technologies: ["React", "Tailwind CSS", "Vercel"].map(name => ({ name, fullWidth: false })),
    links: { live: "https://furniture-landing-page-eta.vercel.app", clientRepo: "https://github.com/Rezwanul777/Furniture-landing-page", serverRepo: "" },
    image: "", order: 2, published: true, challenges: [], futurePlans: [],
  },
  {
    id: "university-website", slug: "university-website", title: "University Website",
    subtitle: "Responsive institutional website",
    briefDescription: "A Bootstrap website that presents university information across desktop and mobile layouts.",
    content: "",
    technologies: ["Bootstrap", "HTML", "CSS"].map(name => ({ name, fullWidth: false })),
    links: { live: "https://prince-london-university.netlify.app", clientRepo: "https://github.com/Rezwanul777/University-Project-Bootsrtap", serverRepo: "" },
    image: "", order: 3, published: true, challenges: [], futurePlans: [],
  },
];

export async function getHomepage() {
  if (!apiConfigured()) return { profile, projects, projectsUnavailable: false };

  const [liveProfile, liveProjects] = await Promise.all([
    api<Partial<Profile> | null>("profile").catch(() => null),
    api<ApiProject[]>("projects").catch(() => null),
  ]);
  // Ignore the bundled backend's starter profile until it is personalized in Admin.
  const adminProfile = liveProfile?.name && liveProfile.name !== "Mahmudul Karim" ? liveProfile : null;
  return {
    profile: adminProfile ? { ...profile, ...adminProfile, avatar: adminProfile.avatar || profile.avatar } : profile,
    projects: liveProjects?.map(normalizeProject) ?? [],
    projectsUnavailable: liveProjects === null,
  };
}

export async function getProject(slug: string) {
  if (!apiConfigured()) return projects.find(project => project.slug === slug) ?? null;

  try {
    return normalizeProject(await api<ApiProject>("projects/" + encodeURIComponent(slug)));
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
