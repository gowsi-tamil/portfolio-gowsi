"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { profile } from "@/lib/data";

const code = [
  { c: "text-fuchsia-400", t: "const " },
  { c: "text-sky-300", t: "gowsikan " },
  { c: "text-muted", t: "= {" },
];

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-32">
      {/* background */}
      <div aria-hidden className="absolute inset-0">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -left-20 top-20 h-96 w-96 animate-blob rounded-full bg-brand/30 blur-3xl" />
        <div className="absolute -right-10 top-40 h-96 w-96 animate-blob rounded-full bg-brand2/25 blur-3xl [animation-delay:-6s]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 animate-blob rounded-full bg-pink-500/20 blur-3xl [animation-delay:-12s]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to opportunities · {profile.location}
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl"
          >
            Hi, I&apos;m <span className="text-gradient">{profile.firstName}</span>
          </motion.h1>

          <div className="mt-4 h-12 overflow-hidden font-display text-2xl font-semibold text-muted sm:h-14 sm:text-4xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                {profile.roles[i]}
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button asChild>
              <a href="#projects">
                <Sparkles size={16} /> View my work
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={profile.resume} download>
                <Download size={16} /> Resume
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="GitHub">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={18} />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="LinkedIn">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={18} />
              </a>
            </Button>
          </motion.div>
        </div>

        {/* floating code card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="hidden animate-float lg:block"
        >
          <div className="glass rounded-3xl p-1 shadow-2xl shadow-brand/20">
            <div className="rounded-[1.35rem] bg-black/40 p-6 font-mono text-sm leading-7 backdrop-blur">
              <div className="mb-4 flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <div>
                {code.map((p, k) => (
                  <span key={k} className={p.c}>{p.t}</span>
                ))}
              </div>
              <div className="pl-5"><span className="text-sky-300">role</span><span className="text-muted">: </span><span className="text-emerald-300">&quot;Full Stack Dev&quot;</span><span className="text-muted">,</span></div>
              <div className="pl-5"><span className="text-sky-300">experience</span><span className="text-muted">: </span><span className="text-amber-300">&quot;5+ yrs&quot;</span><span className="text-muted">,</span></div>
              <div className="pl-5"><span className="text-sky-300">leads</span><span className="text-muted">: </span><span className="text-amber-300">4</span><span className="text-muted"> developers,</span></div>
              <div className="pl-5"><span className="text-sky-300">stack</span><span className="text-muted">: [</span><span className="text-emerald-300">&quot;Next.js&quot;</span><span className="text-muted">, </span><span className="text-emerald-300">&quot;TS&quot;</span><span className="text-muted">, </span><span className="text-emerald-300">&quot;RAG&quot;</span><span className="text-muted">],</span></div>
              <div className="pl-5"><span className="text-sky-300">award</span><span className="text-muted">: </span><span className="text-emerald-300">&quot;Spot Award&quot;</span></div>
              <div className="text-muted">{"};"}</div>
            </div>
          </div>
        </motion.div>
      </div>

      <a href="#about" aria-label="Scroll down" className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-muted">
        <ArrowDown className="animate-bounce" />
      </a>
    </section>
  );
}
