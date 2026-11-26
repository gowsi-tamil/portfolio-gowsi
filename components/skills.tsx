"use client";

import { Chip, Progress } from "@heroui/react";
import { Radar, Doughnut } from "react-chartjs-2";
import {
  ArcElement,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  PointElement,
  RadialLinearScale,
  Tooltip,
} from "chart.js";
import { useTheme } from "next-themes";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Reveal, SectionTitle } from "@/components/reveal";
import { radar, skillGroups } from "@/lib/data";

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend, ArcElement);

export function Skills() {
  const { resolvedTheme } = useTheme();
  const text = resolvedTheme === "light" ? "#5b5b72" : "#9a9ab4";
  const grid = resolvedTheme === "light" ? "rgba(13,13,26,0.12)" : "rgba(255,255,255,0.12)";

  const radarData = {
    labels: radar.labels,
    datasets: [
      {
        label: "Skill focus",
        data: radar.values,
        backgroundColor: "rgba(124,92,255,0.25)",
        borderColor: "#7c5cff",
        pointBackgroundColor: "#22d3ee",
        borderWidth: 2,
      },
    ],
  };

  const doughnutData = {
    labels: ["Frontend", "Backend & APIs", "SEO & Performance", "AI / RAG"],
    datasets: [
      {
        data: [45, 20, 20, 15],
        backgroundColor: ["#7c5cff", "#22d3ee", "#f472b6", "#fbbf24"],
        borderWidth: 0,
        hoverOffset: 10,
      },
    ],
  };

  return (
    <section id="skills" className="relative z-10 mx-auto max-w-6xl px-4 py-28">
      <SectionTitle eyebrow="Skills" title="Modern tools, used with intent" sub="The UI toolkit I reach for, and where I'm strongest." />

      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <Reveal>
          <Tabs defaultValue="frontend">
            <TabsList>
              {skillGroups.map((g) => (
                <TabsTrigger key={g.id} value={g.id}>
                  {g.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {skillGroups.map((g) => (
              <TabsContent key={g.id} value={g.id} className="space-y-5">
                {g.items.map((s) => (
                  <Progress
                    key={s.name}
                    aria-label={s.name}
                    label={s.name}
                    value={s.level}
                    showValueLabel
                    size="md"
                    classNames={{ label: "text-sm font-medium", value: "text-sm text-muted", indicator: "bg-gradient-to-r from-brand to-brand2" }}
                  />
                ))}
                <div className="flex flex-wrap gap-2 pt-2">
                  {g.items.map((s) => (
                    <Chip key={s.name} variant="flat" color="secondary" size="sm">
                      {s.name}
                    </Chip>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={0.1}>
            <div className="glass rounded-3xl p-5">
              <h3 className="mb-2 font-display font-semibold">Skill radar</h3>
              <Radar
                data={radarData}
                options={{
                  plugins: { legend: { display: false } },
                  scales: {
                    r: {
                      min: 0,
                      max: 100,
                      ticks: { display: false },
                      grid: { color: grid },
                      angleLines: { color: grid },
                      pointLabels: { color: text, font: { size: 12 } },
                    },
                  },
                }}
              />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="glass rounded-3xl p-5">
              <h3 className="mb-2 font-display font-semibold">Where my time goes</h3>
              <div className="mx-auto max-w-[260px]">
                <Doughnut
                  data={doughnutData}
                  options={{ cutout: "68%", plugins: { legend: { position: "bottom", labels: { color: text, boxWidth: 10, usePointStyle: true } } } }}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
