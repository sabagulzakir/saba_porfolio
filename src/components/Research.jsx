import { BookOpen, Award } from "lucide-react";
import { research } from "../data/portfolio";
import SectionTitle from "./ui/SectionTitle";
import GlassCard from "./ui/GlassCard";

export default function Research() {
  return (
    <section id="research" className="section-padding">
      <div className="container-custom">
        <SectionTitle subtitle="Published work" title="Research" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {research.map((paper, index) => (
            <GlassCard key={paper.id} delay={index * 0.08} className="flex flex-col">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-blue/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-blue">
                  <BookOpen size={13} />
                  {paper.status}
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-gray-300">
                  {paper.venue}
                </span>
                {paper.highlight && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-teal/15 px-3 py-1 text-xs font-semibold text-accent-teal">
                    <Award size={13} />
                    {paper.highlight}
                  </span>
                )}
              </div>

              <h3 className="font-display text-lg font-semibold leading-snug text-white">
                {paper.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">
                {paper.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {paper.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-charcoal/40 px-3 py-2"
                  >
                    <p className="text-[11px] uppercase tracking-wider text-gray-500">
                      {metric.label}
                    </p>
                    <p className="text-sm font-semibold text-accent-teal">{metric.value}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
