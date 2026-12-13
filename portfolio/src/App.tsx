import { Github, Linkedin, Mail } from "lucide-react";
import { BackToTop, Loader, Nav, NotFound, Progress } from "./components/ui";
import Hero from "./components/Hero";
import { About, Beyond, Certifications, Education, Experience, GitHubSection, Projects, Skills } from "./components/Sections";
import Contact from "./components/Contact";
import { profile } from "./data";

export default function App() {
  if (location.pathname !== "/" && location.pathname !== "/index.html") return <NotFound />;
  return (
    <>
      <Loader /><Progress /><Nav />
      <main>
        <Hero /><About /><Skills /><Projects /><GitHubSection /><Experience /><Education /><Certifications /><Beyond /><Contact />
      </main>
      <footer className="border-t border-line px-5 py-10 text-center text-sm text-mute">
        <p className="font-display text-lg font-bold text-fg">Rakhi Singh</p>
        <p>AI/ML Engineer | Full-Stack Developer</p>
        <div className="my-4 flex justify-center gap-5">
          <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /></a>
          <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /></a>
          <a aria-label="Email" href={`mailto:${profile.email}`}><Mail size={18} /></a>
        </div>
        <p>Designed and built with curiosity, creativity and code.</p>
        <p className="mt-1">© {new Date().getFullYear()} Rakhi Singh</p>
      </footer>
      <BackToTop />
    </>
  );
}
