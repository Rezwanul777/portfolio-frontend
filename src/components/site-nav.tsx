import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Profile } from "@/lib/types";
import { webUrl } from "@/lib/url";

export function SiteNav() {

  return <header className="site-header">
    <div className="shell nav-inner">
      <Link className="wordmark" href="/" aria-label="Rezwanul Haque home"><span className="mark">R<span>.</span></span><span className="brand-name">Rezwanul Haque</span></Link>
      <nav className="nav-links" aria-label="Main navigation">
        <Link href="/#about">About</Link><Link href="/#services">Services</Link><Link href="/#skills">Skills</Link><Link href="/#projects">Work</Link>
      </nav>
      <Button asChild variant="outline" className="nav-contact"><Link href="/#contact">Contact</Link></Button>
    </div>
  </header>;
}

export function SocialLinks({ profile }: { profile: Profile }) {
  const github = webUrl(profile.github);
  const linkedin = webUrl(profile.linkedin);

  return <div className="social-links">
    {github && <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>}
    {linkedin && <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>}
  </div>;
}
