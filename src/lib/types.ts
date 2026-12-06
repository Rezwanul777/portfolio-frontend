export type Profile = {
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  website: string;
  avatar: string;
  resumeUrl: string;
  available: string;
};

export type Technology = { name: string; fullWidth: boolean };
export type ProjectLinks = { live: string; clientRepo: string; serverRepo: string };

export type Project = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  briefDescription: string;
  content: string;
  published: boolean;
  order: number;
  technologies: Technology[];
  links: ProjectLinks | null;
  challenges: { text: string }[];
  futurePlans: { text: string }[];
};

export type ApiProject = Omit<Project, "challenges" | "futurePlans"> & {
  challenges?: Project["challenges"];
  challengesFaced?: string[];
  futurePlans?: (string | { text: string })[];
};

export function normalizeProject(project: ApiProject): Project {
  return {
    ...project,
    challenges: project.challengesFaced?.map(text => ({ text })) ?? project.challenges ?? [],
    futurePlans: (project.futurePlans ?? []).map(item => typeof item === "string" ? { text: item } : item),
  };
}

export type Skill = { id: string; name: string; category: "FRONTEND" | "BACKEND" | "TOOLS" };
export type Experience = { id: string; role: string; company: string; startDate: string; endDate: string; description: string };
export type Message = { id: string; name: string; email: string; message: string; read: boolean; createdAt: string };
export type ActionState = { error?: string; success?: string };
