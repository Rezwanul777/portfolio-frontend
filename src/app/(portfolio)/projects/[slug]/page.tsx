import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { ProjectArt } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { getProject } from "@/lib/content";
import { webUrl } from "@/lib/url";

const loadProject = cache(getProject);
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await loadProject((await params).slug);
  return project ? { title: project.title, description: project.briefDescription || project.subtitle } : {};
}

export default async function ProjectDetail({ params }: Props) {
  const project = await loadProject((await params).slug);
  if (!project) notFound();

  const links = [
    { label: "Live demo", href: webUrl(project.links?.live), Icon: ArrowUpRight },
    { label: "Frontend code", href: webUrl(project.links?.clientRepo), Icon: Github },
    { label: "Backend code", href: webUrl(project.links?.serverRepo), Icon: Github },
  ];

  return <main id="main-content" className="shell detail-page">
      <Link href="/#projects" className="back-link"><ArrowLeft size={16} /> All projects</Link>
      <header className="detail-heading"><h1>{project.title}</h1>{project.subtitle && <p>{project.subtitle}</p>}</header>
      <div className="detail-actions">{links.map(({ label, href, Icon }) => href &&
        <Button key={label} asChild variant={label === "Live demo" ? "default" : "outline"}>
          <a href={href} target="_blank" rel="noreferrer">{label} <Icon /></a>
        </Button>,
      )}</div>
      <ProjectArt project={project} />
      <div className="detail-content">
        {(project.content || project.briefDescription) && <section><h2>Overview</h2>
          {project.briefDescription && project.content && <p className="lead">{project.briefDescription}</p>}
          <p className="whitespace-pre-wrap">{project.content || project.briefDescription}</p>
        </section>}
        {project.technologies.length > 0 && <section><h2>Technology stack</h2>
          <ul className="tags">{project.technologies.map((tech, index) => <li key={index}>{tech.name}</li>)}</ul>
        </section>}
        {[
          { label: "Challenges", items: project.challenges },
          { label: "Future plans", items: project.futurePlans },
        ].map(({ label, items }) => items.length > 0 && <section key={label}><h2>{label}</h2><ul className="detail-list">
          {items.map((item, index) => <li key={index}>{item.text}</li>)}
        </ul></section>)}
      </div>
  </main>;
}
