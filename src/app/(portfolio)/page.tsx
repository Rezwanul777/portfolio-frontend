import Link from "next/link";
import { getHomepage } from "@/lib/content";
import { webUrl } from "@/lib/url";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/site-nav";
import { HeroPortrait } from "@/components/hero-portrait";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { ContactDetails } from "@/components/contact-details";
import { Journey, Services, Skills } from "@/components/portfolio-sections";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { profile, projects, projectsUnavailable } = await getHomepage();
  const resume = webUrl(profile.resumeUrl, true);
  const photo = webUrl(profile.avatar, true) ?? "/portrait.webp";

  return <>
    <main id="main-content">
      <section className="hero-band" aria-labelledby="hero-title">
        <div className="shell hero">
          <div className="hero-copy">
            <p className="hero-label">{profile.title}</p>
            <h1 id="hero-title">Web interfaces that feel simple.<br /><em>Systems built to last.</em></h1>
            <p className="hero-summary">I’m <strong>{profile.name}</strong>. I build responsive applications, design REST APIs, and model the data behind everyday workflows.</p>
            <div className="hero-actions">
              <Button asChild><Link href="#projects">Explore projects</Link></Button>
              {resume && <Button variant="outline" asChild><a href={resume}>View résumé</a></Button>}
              <SocialLinks profile={profile} />
            </div>
          </div>
          <HeroPortrait name={profile.name} photo={photo} location={profile.location} />
        </div>
      </section>

      <section id="about" className="shell section-block about" aria-labelledby="about-title">
        <div className="about-portrait" data-reveal><img src={photo} alt={profile.name} width={444} height={562} loading="lazy" /></div>
        <div data-reveal>
          <h2 id="about-title">About me</h2>
          <p className="about-copy">{profile.bio}</p>
          <Journey />
        </div>
      </section>

      <Services />
      <Skills />

      <section id="projects" className="work-band" aria-labelledby="work-title">
        <div className="shell section-block">
          <div className="section-heading" data-reveal><h2 id="work-title">Selected work</h2><p>Explore the engineering decisions, technology, and source behind each project.</p></div>
          {projects.length > 0
            ? <div className="project-grid">{projects.map(project => <ProjectCard key={project.id} project={project} />)}</div>
            : <p>{projectsUnavailable ? "Projects are temporarily unavailable. Please check back shortly." : "New projects will appear here when published."}</p>}
        </div>
      </section>

      <section id="contact" className="contact-band" aria-labelledby="contact-title">
        <div className="shell section-block contact-grid">
          <div className="contact-intro" data-reveal>
            <h2 id="contact-title">What are you building?</h2>
            <p>I’m open to full-stack roles and project collaborations. Share what your team needs, and we can talk through how I can help.</p>
            <ContactDetails location={profile.location} resume={resume} />
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
    <footer className="shell site-footer"><span>© {new Date().getFullYear()} {profile.name}</span><SocialLinks profile={profile} /></footer>
    <Reveal />
  </>;
}
