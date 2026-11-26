"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { Card, CardBody } from "@heroui/react";
import { Crown, Rocket, Search, Users } from "lucide-react";
import { Reveal, SectionTitle } from "@/components/reveal";
import { profile, stats } from "@/lib/data";

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

const pillars = [
  { icon: Rocket, title: "Frontend craft", text: "Pixel-accurate, responsive, accessible UIs with React, Next.js and Tailwind." },
  { icon: Search, title: "SEO & performance", text: "Core Web Vitals, structured SEO and caching that move search visibility." },
  { icon: Users, title: "Team leadership", text: "Lead 4 developers: planning, reviews, mentoring and delivery ownership." },
  { icon: Crown, title: "Ownership", text: "End-to-end delivery recognised with a Spot Award for CRM integrations." },
];

export function About() {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-6xl px-4 py-28">
      <SectionTitle eyebrow="About" title="Frontend-first, full stack when it counts" />

      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <Card key={s.label} className="glass" shadow="none">
                <CardBody className="p-5">
                  <div className="text-gradient font-display text-4xl font-bold">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-sm text-muted">{s.label}</div>
                </CardBody>
              </Card>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="glass spotlight relative h-full rounded-3xl p-6 transition-transform hover:-translate-y-1">
                <div className="mb-4 inline-flex rounded-2xl bg-gradient-to-br from-brand to-brand2 p-3 text-white">
                  <p.icon size={20} />
                </div>
                <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
