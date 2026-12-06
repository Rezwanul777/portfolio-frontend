import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { adminApi } from "@/lib/api";
import type { Project } from "@/lib/types";
import { AdminNav } from "@/components/admin-nav";
import { Button } from "@/components/ui/button";

export default async function AdminProjects({ searchParams }: { searchParams: Promise<{ deleted?: string }> }) {
  const [projects, query] = await Promise.all([adminApi<Project[]>("projects/all"), searchParams]);

  return <><AdminNav /><main id="main-content" className="shell admin-page">
    <div className="admin-heading"><div><h1>Projects</h1><p>Manage drafts and published case studies.</p></div>
      <Button asChild><Link href="/admin/projects/new"><Plus /> Add project</Link></Button>
    </div>
    {query.deleted === "1" && <p className="form-success" role="status">Project deleted.</p>}
    <div className="admin-card admin-list">
      {projects.length === 0 && <p>No projects yet. Add your first project to get started.</p>}
      {projects.map(project => <article className="admin-row" key={project.id}>
        <div><h2>{project.title}</h2><p>{project.published ? "Published" : "Draft"} · {project.slug}</p></div>
        <div className="detail-actions">
          {project.published && <Button asChild variant="outline"><Link href={`/projects/${encodeURIComponent(project.slug)}`}>View <ArrowUpRight /></Link></Button>}
          <Button asChild variant="outline"><Link href={`/admin/projects/${project.id}`}>Edit</Link></Button>
        </div>
      </article>)}
    </div>
  </main></>;
}
