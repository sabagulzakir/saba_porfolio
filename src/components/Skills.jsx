import { BarChart3, Brain, Code2, Scan, Users } from "lucide-react";
import { skillGroups } from "../data/portfolio";
import SectionTitle from "./ui/SectionTitle";
import GlassCard from "./ui/GlassCard";

const icons = {
  "Machine Learning / Deep Learning": Brain,
  "Medical Imaging": Scan,
  "Data Science & Analytics": BarChart3,
  "Web & QA": Code2,
  "Soft skills": Users,
};

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-charcoal-light/30">
      <div className="container-custom">
        <SectionTitle subtitle="What I work with" title="Skills" />

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.category] || Brain;
            return (
              <GlassCard
                key={group.category}
                delay={index * 0.06}
                className={index === skillGroups.length - 1 ? "md:col-span-2" : ""}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-xl bg-accent-blue/10 p-2.5 text-accent-teal">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
