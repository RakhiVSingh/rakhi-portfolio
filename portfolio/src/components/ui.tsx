import { useEffect, useState, ReactNode } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp, Menu, Moon, Sun, X, Download } from "lucide-react";
import { nav, profile } from "../data";

export const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} className="mx-auto max-w-6xl px-5 py-20">
    <h2 className="mb-10 text-3xl font-bold md:text-4xl">{title}</h2>{children}
  </section>
);

export function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => { const t = setTimeout(() => setShow(false), 700); return () => clearTimeout(t); }, []);
  if (!show) return null;
  return <div className="fixed inset-0 z-[100] grid place-items-center bg-bg" role="status" aria-label="Loading">
    <div className="h-10 w-10 animate-spin rounded-full border-2 border-line border-t-accent" /></div>;
}

export function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div style={{ scaleX }} className="fixed left-0 top-0 z-[60] h-0.5 w-full origin-left bg-accent" />;
}

export function BackToTop() {
  const [v, setV] = useState(false);
  useEffect(() => { const f = () => setV(scrollY > 600); addEventListener("scroll", f); return () => removeEventListener("scroll", f); }, []);
  if (!v) return null;
  return <button aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
    className="btn btn-primary fixed bottom-6 right-6 z-40 !p-3"><ArrowUp size={18} /></button>;
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(() => localStorage.getItem("theme") === "light");
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    localStorage.setItem("theme", light ? "light" : "dark");
  }, [light]);
  const links = nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="text-sm text-mute transition hover:text-fg">{n}</a>);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#home" className="font-display text-lg font-bold">Rakhi<span className="text-accent"> Singh</span></a>
        <div className="hidden items-center gap-5 lg:flex">{links}</div>
        <div className="flex items-center gap-2">
          <a href={profile.resume} download className="btn btn-primary hidden sm:inline-flex"><Download size={15} />Resume</a>
          <button aria-label="Toggle theme" onClick={() => setLight(!light)} className="btn btn-ghost !p-2.5">{light ? <Moon size={16} /> : <Sun size={16} />}</button>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="btn btn-ghost !p-2.5 lg:hidden">{open ? <X size={16} /> : <Menu size={16} />}</button>
        </div>
      </nav>
      {open && <div className="flex flex-col gap-4 border-t border-line px-5 py-4 lg:hidden">{links}
        <a href={profile.resume} download className="btn btn-primary w-fit"><Download size={15} />Resume</a></div>}
    </header>
  );
}

export const NotFound = () => (
  <main className="grid min-h-screen place-items-center px-5 text-center">
    <div><h1 className="text-6xl font-bold">404</h1><p className="mt-3 text-mute">This page doesn't exist.</p>
      <a href="/" className="btn btn-primary mt-6">Back to portfolio</a></div></main>
);
