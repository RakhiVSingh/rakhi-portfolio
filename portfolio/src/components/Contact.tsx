import { FormEvent, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { Section } from "./ui";
import { profile } from "../data";

type State = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };
const KEY = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) || profile.formKey;

export default function Contact() {
  const [s, setS] = useState<State>({ kind: "idle" });
  const [errs, setErrs] = useState<Record<string, string>>({});

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; const d = new FormData(form);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const next: Record<string, string> = {};
    if (v("name").length < 2) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) next.email = "Enter a valid email address.";
    if (v("subject").length < 3) next.subject = "Add a subject.";
    if (v("message").length < 10) next.message = "Write at least 10 characters.";
    setErrs(next); if (Object.keys(next).length) return;
    if (!KEY) { setS({ kind: "error", msg: `The form isn't connected yet. Email me at ${profile.email} instead.` }); return; }
    setS({ kind: "sending" });
    try {
      const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: KEY, name: v("name"), email: v("email"), subject: v("subject"), message: v("message") }) });
      const j = await r.json();
      if (r.ok && j.success) { setS({ kind: "ok", msg: "Message sent. I'll reply by email." }); form.reset(); }
      else setS({ kind: "error", msg: j.message || "Sending failed. Please try again or email me directly." });
    } catch { setS({ kind: "error", msg: "Network error. Please try again or email me directly." }); }
  }

  const F = ({ n, label, area }: { n: string; label: string; area?: boolean }) => (
    <label className="block text-sm">{label}
      {area ? <textarea name={n} rows={5} className="field mt-1" aria-invalid={!!errs[n]} /> : <input name={n} type={n === "email" ? "email" : "text"} className="field mt-1" aria-invalid={!!errs[n]} />}
      {errs[n] && <span role="alert" className="text-xs text-red-400">{errs[n]}</span>}
    </label>);

  return (
    <Section id="contact" title="Have an Idea? Let's Build Something.">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="max-w-md leading-relaxed text-mute">I'm always interested in connecting with people, exploring opportunities and working on meaningful technology projects.</p>
          <div className="mt-6 flex flex-col items-start gap-3">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}><Mail size={15} />{profile.email}</a>
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} />LinkedIn</a>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer"><Github size={15} />GitHub</a>
          </div>
        </div>
        <form onSubmit={submit} noValidate className="card space-y-4 p-6">
          <F n="name" label="Name" /><F n="email" label="Email" /><F n="subject" label="Subject" /><F n="message" label="Message" area />
          <button className="btn btn-primary" disabled={s.kind === "sending"}>{s.kind === "sending" ? "Sending…" : "Send message"}</button>
          <p role="status" className={`text-sm ${s.kind === "error" ? "text-red-400" : "text-accent"}`}>{s.msg}</p>
        </form>
      </div>
    </Section>
  );
}
