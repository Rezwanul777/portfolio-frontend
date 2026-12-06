import Link from "next/link";
import { Building2, Code2, PanelsTopLeft, Sofa } from "lucide-react";
import type { Project } from "@/lib/types";
import { webUrl } from "@/lib/url";

const knownProjects = {
  "hotel-rooftop": { tone: "hotel", Icon: Building2 },
  "furniture-landing-page": { tone: "furniture", Icon: Sofa },
  "university-website": { tone: "university", Icon: PanelsTopLeft },
};

export function ProjectArt({ project }: { project: Project }) {
  const image = webUrl(project.image, true);
  const { tone, Icon } = knownProjects[project.slug as keyof typeof knownProjects] ?? { tone: "other", Icon: Code2 };

  if (image) {
    return <div className="project-art project-image">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={`${project.title} screenshot`} loading="lazy" width={1000} height={560} />
    </div>;
  }

  return <div className={`project-art project-art--${tone}`} aria-hidden="true">
    <div className="art-tile"><Icon strokeWidth={1.25} /><span>{project.title}</span></div>
    <div className="art-satellite" />
  </div>;
}

export function ProjectCard({ project }: { project: Project }) {
  const decision = project.content.split(/\r?\n\s*\r?\n/, 1)[0]?.trim() ?? "";
  const excerpt = decision.length > 250 ? decision.slice(0, 247).replace(/\s+\S*$/, "") + "…" : decision;
  const live = webUrl(project.links?.live);
  const detail = `/projects/${encodeURIComponent(project.slug)}`;

  return <article className="project-card" data-reveal>
    <Link href={detail} className="work-media" aria-label={`Read the ${project.title} case study`}><ProjectArt project={project} /></Link>
    <div className="project-body">
      {project.subtitle && <p className="project-kind">{project.subtitle}</p>}
      <h3>{project.title}</h3>
      {project.briefDescription && <p>{project.briefDescription}</p>}
      {excerpt && <div className="project-decision"><h4>Engineering decision</h4><p>{excerpt}</p></div>}
      {project.challenges.length > 0 && <ul className="project-points">{project.challenges.slice(0, 3).map((item, index) => <li key={index}>{item.text}</li>)}</ul>}
      {project.technologies.length > 0 && <ul className="tags">{project.technologies.map((tech, index) => <li key={index}>{tech.name}</li>)}</ul>}
      <div className="detail-actions">
        <Link className="case-button" href={detail}>Read case study</Link>
        {live && <a className="case-button outline" href={live} target="_blank" rel="noreferrer">Live demo</a>}
      </div>
    </div>
  </article>;
}
