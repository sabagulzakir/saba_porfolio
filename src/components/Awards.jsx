import { Award } from "lucide-react";
import { awards } from "../data/portfolio";
import SectionTitle from "./ui/SectionTitle";
import GlassCard from "./ui/GlassCard";

export default function Awards() {
  return (
    <section id="awards" className="section-padding">
      <div className="container-custom">
        <SectionTitle subtitle="Recognition" title="Awards" />

        <div className="grid gap-6 sm:grid-cols-2">
          {awards.map((award, index) => (
            <GlassCard key={award.id} delay={index * 0.06} className="flex items-start gap-4">
              <div className="rounded-xl bg-accent-teal/10 p-3 text-accent-teal">
                <Award size={22} />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">{award.title}</h3>
                <p className="mt-1 text-sm text-gray-400">{award.detail}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
