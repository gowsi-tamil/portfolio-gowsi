"use client";

import { Chip } from "@heroui/react";
import { Award, Briefcase, GraduationCap } from "lucide-react";
import { Reveal, SectionTitle } from "@/components/reveal";
import { education, experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="relative z-10 mx-auto max-w-6xl px-4 py-28">
      <SectionTitle eyebrow="Experience" title="Where I've shipped" />

      <div className="relative space-y-10 border-l border-line pl-8 sm:pl-12">
        {experience.map((job, idx) => (
          <Reveal key={job.company} delay={idx * 0.1}>
            <div className="relative">
              <span className="absolute -left-[2.9rem] top-1 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand2 text-white shadow-lg shadow-brand/40 sm:-left-[3.9rem]">
                <Briefcase size={16} />
              </span>
              <div className="glass rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold sm:text-2xl">{job.role}</h3>
                    <p className="text-muted">{job.company}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Chip variant="bordered" size="sm">{job.period}</Chip>
                    {job.badge && (
                      <Chip color="warning" variant="flat" size="sm" startContent={<Award size={14} />}>
                        {job.badge}
                      </Chip>
                    )}
                  </div>
                </div>

                <div className="mt-6 space-y-6">
                  {job.projects.map((p) => (
                    <div key={p.name}>
                      <h4 className="font-semibold text-brand">{p.name}</h4>
                      <ul className="mt-2 space-y-2 text-sm leading-relaxed text-muted">
                        {p.points.map((pt) => (
                          <li key={pt} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand2" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal>
          <div className="relative">
            <span className="absolute -left-[2.9rem] top-1 flex h-9 w-9 items-center justify-center rounded-full bg-surface text-brand ring-1 ring-line sm:-left-[3.9rem]">
              <GraduationCap size={16} />
            </span>
            <div className="glass rounded-3xl p-6">
              <h3 className="font-display text-lg font-semibold">{education.degree}</h3>
              <p className="text-muted">
                {education.school} · {education.period}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
