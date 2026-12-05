import { Globe, Leaf, School } from "lucide-react";
import { leadership } from "../data/portfolio";
import SectionTitle from "./ui/SectionTitle";
import GlassCard from "./ui/GlassCard";

const icons = { web: Globe, leaf: Leaf, school: School };

export default function Leadership() {
  return (
    <section id="leadership" className="section-padding">
      <div className="container-custom">
        <SectionTitle subtitle="Beyond the lab" title="Leadership & Volunteering" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {leadership.map((item, index) => {
            const Icon = icons[item.icon] || Leaf;
            return (
              <GlassCard key={item.id} delay={index * 0.08} className="flex flex-col">
                <div className="mb-4 inline-flex w-fit rounded-xl bg-accent-teal/10 p-3 text-accent-teal">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{item.role}</h3>
                <p className="mt-1 text-sm font-medium text-accent-teal">{item.organization}</p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-gray-400">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
