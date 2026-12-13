import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, X, Star, GraduationCap, Award } from "lucide-react";
import { Section } from "./ui";
import { certs, experience, Filter, pillars, profile, Project, projects, skills } from "../data";

export const About = () => (
  <Section id="about" title="A Little About Me">
    <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
      <div className="max-w-prose space-y-4 leading-relaxed text-mute">
        <p>I'm a Computer Engineering student specialising in Artificial Intelligence and Machine Learning at the University of Mumbai. My interests span AI/ML, software engineering and full-stack web development.</p>
        <p>I enjoy working on projects that combine technology with practical problem-solving. From building interactive web applications to exploring intelligent systems, I like understanding how things work and turning concepts into functional products.</p>
        <p>Apart from technology, I have experience teaching Science and Mathematics to Class 10 students, which has helped me develop communication, patience and problem-solving skills.</p>
        <p>I'm always curious to learn new technologies, experiment with ideas and improve as an engineer.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
        {pillars.map(([t, d]) => <div key={t} className="card p-4"><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-mute">{d}</p></div>)}
      </div>
    </div>
  </Section>
);

export const Skills = () => (
  <Section id="skills" title="Technical Skills">
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {Object.entries(skills).map(([cat, list]) => (
        <div key={cat} className="card p-5 transition hover:border-accent">
          <h3 className="mb-3 font-semibold">{cat}</h3>
          <ul className="flex flex-wrap gap-2">{list.map((s) => <li key={s} className="rounded-md border border-line px-2.5 py-1 text-sm text-mute">{s}</li>)}</ul>
        </div>))}
    </div>
  </Section>
);

const filters: Filter[] = ["All", "AI/ML", "Web", "Python", "Java"];

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => { const f = (e: KeyboardEvent) => e.key === "Escape" && onClose(); addEventListener("keydown", f); return () => removeEventListener("keydown", f); }, [onClose]);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}
      className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-label={p.title}>
      <motion.div initial={{ y: 20 }} animate={{ y: 0 }} onClick={(e) => e.stopPropagation()} className="card max-h-[85vh] w-full max-w-xl overflow-auto !bg-panel p-6">
        <div className="flex items-start justify-between gap-4"><div><h3 className="text-2xl font-bold">{p.title}</h3><p className="text-sm text-mute">{p.category}</p></div>
          <button aria-label="Close" onClick={onClose}><X /></button></div>
        <p className="mt-4 leading-relaxed text-mute">{p.desc}</p>
        <h4 className="mt-5 font-semibold">Features</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-mute">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        {p.stack.length > 0 && <><h4 className="mt-5 font-semibold">Built with</h4><p className="mt-1 text-sm text-mute">{p.stack.join(", ")}</p></>}
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn btn-ghost" href={p.repo ?? profile.github} target="_blank" rel="noreferrer"><Github size={15} />View on GitHub</a>
          {p.live && <a className="btn btn-primary" href={p.live} target="_blank" rel="noreferrer"><ExternalLink size={15} />Live demo</a>}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [f, setF] = useState<Filter>("All"); const [sel, setSel] = useState<Project | null>(null);
  const list = projects.filter((p) => f === "All" || p.tags.includes(f));
  return (
    <Section id="projects" title="Projects">
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map((x) => <button key={x} aria-pressed={f === x} onClick={() => setF(x)}
          className={`btn !py-1.5 ${f === x ? "btn-primary" : "btn-ghost"}`}>{x}</button>)}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {list.map((p, i) => (
          <article key={p.id} className={`card flex flex-col p-6 transition hover:border-accent ${i === 0 && f === "All" ? "md:col-span-2" : ""}`}>
            {/* Cover art lives in /public/projects. Replace with a real screenshot by changing `image` in data.ts */}
            <img src={p.image} alt="" loading="lazy" className="mb-4 h-44 w-full rounded-lg border border-line object-cover" />
            <p className="text-sm text-accent">{p.category}</p>
            <h3 className="mt-1 text-xl font-bold">{p.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">{p.desc}</p>
            {p.stack.length > 0 && <ul className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((s) => <li key={s} className="rounded border border-line px-2 py-0.5 text-xs text-mute">{s}</li>)}</ul>}
            <div className="mt-5 flex gap-3">
              <button className="btn btn-primary" onClick={() => setSel(p)}>View Project</button>
              <a className="btn btn-ghost" href={p.repo ?? profile.github} target="_blank" rel="noreferrer" aria-label={`${p.title} on GitHub`}><Github size={15} />GitHub</a>
            </div>
          </article>))}
      </div>
      <AnimatePresence>{sel && <Modal p={sel} onClose={() => setSel(null)} />}</AnimatePresence>
    </Section>
  );
}

interface Repo { id: number; name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; }
export function GitHubSection() {
  const [repos, setRepos] = useState<Repo[] | null>(null); const [err, setErr] = useState(false);
  useEffect(() => {
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=6`)
      .then((r) => (r.ok ? r.json() : Promise.reject())).then(setRepos).catch(() => setErr(true));
  }, []);
  return (
    <Section id="github" title="On GitHub">
      {err && <p className="text-mute">Couldn't load repositories right now. <a className="text-accent underline" href={profile.github}>Open GitHub</a>.</p>}
      {!repos && !err && <p className="text-mute">Loading repositories…</p>}
      {repos && repos.length === 0 && <p className="text-mute">No public repositories yet.</p>}
      <div className="grid gap-4 md:grid-cols-3">
        {repos?.map((r) => (
          <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer" className="card block p-4 transition hover:border-accent">
            <h3 className="font-semibold">{r.name}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-mute">{r.description ?? "No description"}</p>
            <p className="mt-3 flex gap-3 text-xs text-mute">{r.language && <span>{r.language}</span>}<span className="inline-flex items-center gap-1"><Star size={12} />{r.stargazers_count}</span></p>
          </a>))}
      </div>
      <div className="card mt-6 overflow-x-auto p-4">
        <img src={`https://ghchart.rshah.org/a78bfa/${profile.githubUser}`} alt="GitHub contribution activity for RakhiVSingh" loading="lazy" className="min-w-[640px]" />
      </div>
    </Section>
  );
}

export const Experience = () => (
  <Section id="experience" title="Experience">
    <ol className="space-y-8 border-l border-line pl-6">
      {experience.map((e) => (
        <li key={e.title} className="relative">
          <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
          <h3 className="text-lg font-semibold">{e.title}</h3>{e.when && <p className="text-sm text-accent">{e.when}</p>}
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-mute">{e.pts.map((x) => <li key={x}>{x}</li>)}</ul>
        </li>))}
    </ol>
  </Section>
);

export const Education = () => (
  <Section id="education" title="Education">
    <div className="card flex gap-4 p-6"><GraduationCap className="shrink-0 text-accent" />
      <div><h3 className="text-lg font-semibold">Bachelor of Engineering, Computer Science (Artificial Intelligence and Machine Learning)</h3>
        <p className="text-mute">University of Mumbai</p><p className="mt-1 text-sm text-mute">September 2023 to May 2027 · CGPA 7.1</p></div></div>
  </Section>
);

export const Certifications = () => (
  <Section id="certifications" title="Certifications and Achievements">
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {certs.map((c) => (
        <div key={c.title} className="card p-5">
          {c.image ? <a href={c.image} target="_blank" rel="noreferrer"><img src={c.image} alt={`Certificate: ${c.title}`} loading="lazy" className="mb-3 h-40 w-full rounded-lg border border-line bg-white object-cover object-top" /></a>
          : <div className="mb-3 grid h-24 place-items-center rounded-lg border border-dashed border-line text-xs text-mute">Certificate image</div>}
          <Award size={18} className="text-accent" /><h3 className="mt-2 font-semibold">{c.title}</h3><p className="text-sm text-mute">{c.sub}</p>
          {c.url && <a href={c.url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-accent underline">Verify</a>}
        </div>))}
    </div>
  </Section>
);

export const Beyond = () => (
  <Section id="beyond" title="Beyond Coding">
    <ul className="flex flex-wrap gap-3">{["Reading", "Music", "Teaching", "Learning new technologies", "Problem-solving"].map((x) => <li key={x} className="card px-4 py-2 text-sm">{x}</li>)}</ul>
  </Section>
);
