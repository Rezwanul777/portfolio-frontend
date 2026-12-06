import { Atom, Blocks, Braces, CircleCheck, Cloud, Code2, Container, Database, GitBranch, GraduationCap, Layers3, Link2, Search, Server, ShieldCheck, Terminal, Workflow } from "lucide-react";

const services = [
  { Icon: Layers3, name: "Full-stack web applications", copy: "Build responsive dashboards and web applications around your team’s daily workflow.", items: ["React and Next.js interfaces", "Type-safe application logic", "Mobile and desktop layouts"] },
  { Icon: Server, name: "APIs & backend systems", copy: "Design REST APIs that handle validation, user roles, and integrations predictably.", items: ["Express and Node.js APIs", "Authentication and role-based access", "Stripe and webhook integrations"] },
  { Icon: Database, name: "Database design", copy: "Model how your application stores and retrieves data, from relationships to operational workflows.", items: ["PostgreSQL and Prisma schemas", "MongoDB document modeling", "Queries and migrations"] },
];

const skillGroups = [
  { Icon: Layers3, name: "Frontend engineering", description: "Interfaces, rendering, and application state.", items: [[Layers3, "Next.js", "App Router and server rendering"], [Atom, "React", "Components and state"], [Braces, "TypeScript", "Typed application logic"], [Code2, "JavaScript", "Async browser and server code"], [Blocks, "Tailwind CSS", "Responsive styling"], [Workflow, "Redux Toolkit", "Shared application state"]] },
  { Icon: Server, name: "Backend & systems", description: "Business rules, API contracts, and access control.", items: [[Server, "Node.js", "Server-side JavaScript"], [Terminal, "Express.js", "Routes and middleware"], [Code2, "REST APIs", "Validation and API design"], [ShieldCheck, "JWT", "Authentication and roles"]] },
  { Icon: Database, name: "Databases", description: "Relational and document data modeling.", items: [[Database, "PostgreSQL", "Schemas and relationships"], [Layers3, "Prisma", "Queries and migrations"], [Database, "MongoDB", "Document modeling"]] },
  {
    Icon: GitBranch,
    name: "DevOps & integrations",
    description: "Version control, containerization, deployments, and payments.",
    items: [
      [GitBranch, "Git & GitHub", "Version control"],
      [Container, "Docker", "Application containerization"],
      [Workflow, "CI/CD Pipelines", "Automated builds and deployments"],
      [Cloud, "Vercel", "Web deployment"],
      [Link2, "Stripe", "Checkout and webhooks"],
    ],
  },
  { Icon: Search, name: "AI engineering", description: "Recently learned", items: [[Search, "RAG", "Retrieval-augmented generation"], [Workflow, "LangChain", "Building retrieval workflows"]] },
] satisfies { Icon: typeof Layers3; name: string; description: string; items: [typeof Layers3, string, string][] }[];

export function Journey() {
  return <div className="journey">
    <article><GraduationCap aria-hidden="true" /><div>
      <p>Programming Hero · Batch 7 · Completed</p><h3>AI-Driven Full-Stack Engineering</h3>
      <p>I completed Batch 7 and built on my full-stack practice by learning RAG and LangChain.</p>
    </div></article>
    <article><GraduationCap aria-hidden="true" /><div>
      <p>University of the People · In progress</p><h3>Bachelor of Science in Computer Science</h3>
      <a href="https://www.uopeople.edu/">University of the People</a>
    </div></article>
  </div>;
}

export function Services() {
  return <section id="services" className="shell section-block" aria-labelledby="services-title">
    <div className="section-heading" data-reveal><h2 id="services-title">What I build</h2><p>Frontend, APIs, and databases for teams that need a complete web application.</p></div>
    <div className="services-grid">{services.map(({ Icon, name, copy, items }) => <article className="service-card" key={name} data-reveal>
      <span className="section-icon"><Icon aria-hidden="true" /></span><h3>{name}</h3><p>{copy}</p>
      <ul>{items.map(item => <li key={item}><CircleCheck size={16} aria-hidden="true" />{item}</li>)}</ul>
    </article>)}</div>
  </section>;
}

export function Skills() {
  return <section id="skills" className="skills-band" aria-labelledby="skills-title">
    <div className="shell section-block">
      <div className="section-heading" data-reveal><h2 id="skills-title">Technical skills</h2></div>
      <div className="skills-grid">{skillGroups.map(({ Icon, name, description, items }) => <article className="skill-panel" key={name} data-reveal>
        <header><span className="section-icon"><Icon aria-hidden="true" /></span><div><h3>{name}</h3><p>{description}</p></div></header>
        <ul>{items.map(([ItemIcon, title, copy]) => <li key={title}><ItemIcon size={19} aria-hidden="true" /><div><strong>{title}</strong><small>{copy}</small></div></li>)}</ul>
      </article>)}</div>
    </div>
  </section>;
}
