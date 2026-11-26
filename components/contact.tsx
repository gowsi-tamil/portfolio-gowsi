"use client";

import { useState } from "react";
import { Button as MuiButton, TextField, Tooltip } from "@mui/material";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { Reveal, SectionTitle } from "@/components/reveal";
import { profile } from "@/lib/data";

const channels = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: Linkedin, label: "LinkedIn", href: profile.linkedin },
  { icon: Github, label: "GitHub", href: profile.github },
  { icon: MapPin, label: profile.location, href: undefined },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-6xl px-4 py-28">
      <SectionTitle eyebrow="Contact" title="Let's build something great" sub="Open to full stack, frontend and team-lead roles." />

      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <ul className="space-y-3">
            {channels.map((c) => {
              const inner = (
                <>
                  <span className="rounded-xl bg-gradient-to-br from-brand to-brand2 p-2.5 text-white">
                    <c.icon size={18} />
                  </span>
                  <span className="text-sm">{c.label}</span>
                </>
              );
              const cls = "glass flex items-center gap-4 rounded-2xl p-4 transition-transform hover:-translate-y-0.5";
              return (
                <li key={c.label}>
                  {c.href ? (
                    <Tooltip title={c.href.startsWith("http") ? "Opens in new tab" : "Click to contact"} arrow>
                      <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>
                        {inner}
                      </a>
                    </Tooltip>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} className="glass space-y-5 rounded-3xl p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField label="Your name" value={form.name} onChange={set("name")} required fullWidth />
              <TextField label="Your email" type="email" value={form.email} onChange={set("email")} required fullWidth />
            </div>
            <TextField label="Message" value={form.message} onChange={set("message")} required fullWidth multiline minRows={5} />
            <MuiButton type="submit" variant="contained" size="large" endIcon={<Send size={16} />} sx={{ borderRadius: 999, textTransform: "none", px: 4 }}>
              Send message
            </MuiButton>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
