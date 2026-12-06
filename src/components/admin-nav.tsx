import Link from "next/link";
import { ArrowUpRight, LogOut } from "lucide-react";
import { signOut } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";

export function AdminNav() {
  return <header className="site-header">
    <div className="shell nav-inner admin-nav">
      <Link className="wordmark" href="/admin"><span className="mark">R<span>.</span></span><span className="brand-name">Portfolio admin</span></Link>
      <nav className="nav-links" aria-label="Admin navigation">
        <Link href="/admin">Projects</Link><Link href="/admin/profile">Profile</Link><Link href="/admin/inbox">Inbox</Link>
        <Link href="/">View site <ArrowUpRight size={14} /></Link>
      </nav>
      <form action={signOut}><Button type="submit" variant="outline" className="nav-contact">Sign out <LogOut /></Button></form>
    </div>
  </header>;
}
