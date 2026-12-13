import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import { profile, roles } from "../data";

function Typing() {
  const [i, setI] = useState(0); const [n, setN] = useState(0); const [del, setDel] = useState(false);
  useEffect(() => {
    const w = roles[i];
    const t = setTimeout(() => {
      if (!del && n < w.length) setN(n + 1);
      else if (!del) setDel(true);
      else if (n > 0) setN(n - 1);
      else { setDel(false); setI((i + 1) % roles.length); }
    }, !del && n === w.length ? 1400 : del ? 40 : 80);
    return () => clearTimeout(t);
  }, [n, del, i]);
  return <span className="text-accent" aria-label={roles.join(", ")}>{roles[i].slice(0, n)}<span className="animate-pulse">|</span></span>;
}

// Neural-network backdrop: a fixed node/edge layout, one soft pulse
function Net() {
  const pts = [[60,80],[60,200],[60,320],[220,50],[220,140],[220,230],[220,330],[380,110],[380,230],[380,310]];
  const layers = [[0,1,2],[3,4,5,6],[7,8,9]];
  return <svg aria-hidden className="absolute right-0 top-24 -z-0 h-[420px] w-[440px] opacity-30 max-lg:hidden" viewBox="0 0 440 400">
    {layers.slice(0, 2).flatMap((l, k) => l.flatMap((a) => layers[k + 1].map((b) =>
      <line key={`${a}-${b}`} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="var(--accent)" strokeWidth=".6" />)))}
    {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="var(--accent)" className="animate-pulse" style={{ animationDelay: `${i * 0.25}s`, animationDuration: "3s" }} />)}
  </svg>;
}

export default function Hero() {
  return (
    <section id="home" className="relative mx-auto flex min-h-screen max-w-6xl items-center overflow-hidden px-5 pt-24">
      <Net />
      <div className="relative grid items-center gap-12 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-mute">Hi, I'm Rakhi Singh.</p>
          <h1 className="mt-2 text-4xl font-bold leading-tight md:text-6xl">I build intelligent solutions and meaningful digital experiences.</h1>
          <p className="mt-4 text-xl font-medium">I'm an <Typing /></p>
          <p className="mt-5 max-w-xl leading-relaxed text-mute">I'm a Computer Engineering student specialising in Artificial Intelligence and Machine Learning, with a strong interest in full-stack development. I enjoy transforming ideas into practical applications using modern web technologies, Python and AI-powered solutions.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">Explore My Work</a>
            <a href="#contact" className="btn btn-ghost">Let's Connect</a>
            <a href={profile.resume} download className="btn btn-ghost"><Download size={15} />Resume</a>
          </div>
          <div className="mt-6 flex items-center gap-4 text-mute">
            <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer" className="hover:text-accent"><Github /></a>
            <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent"><Linkedin /></a>
            <a aria-label="Email" href={`mailto:${profile.email}`} className="hover:text-accent"><Mail /></a>
          </div>
        </div>
        <img src="/profile.jpg" alt="Rakhi Singh" width={288} height={288} fetchPriority="high"
          className="mx-auto aspect-square w-60 rounded-full border border-line object-cover shadow-[0_0_60px_-15px_var(--accent)] md:w-72" />
      </div>
    </section>
  );
}
