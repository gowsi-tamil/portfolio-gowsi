"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Keyboard, Navigation, Pagination } from "swiper/modules";
import { Chip } from "@heroui/react";
import { ExternalLink } from "lucide-react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal, SectionTitle } from "@/components/reveal";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" className="relative z-10 py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="Projects" title="Selected work" sub="Drag, swipe or use the arrows to browse." />
      </div>

      <Reveal>
        <Swiper
          modules={[EffectCoverflow, Pagination, Navigation, Autoplay, Keyboard]}
          effect="coverflow"
          grabCursor
          centeredSlides
          loop
          keyboard
          slidesPerView="auto"
          coverflowEffect={{ rotate: 30, stretch: 0, depth: 120, modifier: 1, slideShadows: false }}
          autoplay={{ delay: 4200, disableOnInteraction: true, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          navigation
          className="!pb-14"
        >
          {projects.map((p) => (
            <SwiperSlide key={p.title} className="!w-[310px] sm:!w-[420px]">
              <article className="glass flex h-full flex-col overflow-hidden rounded-3xl">
                <div className={`relative h-40 bg-gradient-to-br ${p.gradient}`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
                  <Badge className="absolute left-4 top-4 border-white/40 bg-black/30 text-white">{p.tag}</Badge>
                  <span className="absolute bottom-4 right-4 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    {p.highlight}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <Chip key={s} size="sm" variant="flat">
                        {s}
                      </Chip>
                    ))}
                  </div>
                  {p.link && (
                    <Button asChild size="sm" className="mt-5 self-start">
                      <a href={p.link} target="_blank" rel="noreferrer">
                        {p.linkLabel} <ExternalLink size={14} />
                      </a>
                    </Button>
                  )}
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </Reveal>
    </section>
  );
}
