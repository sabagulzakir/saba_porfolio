import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "../data/portfolio";
import SectionTitle from "./ui/SectionTitle";

export default function Timeline() {
  return (
    <section id="experience" className="section-padding bg-charcoal-light/30">
      <div className="container-custom">
        <SectionTitle subtitle="Internships" title="Experience" />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-accent-blue via-accent-teal to-transparent md:left-6" />

          <div className="space-y-8">
            {experience.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative pl-14 md:pl-16"
              >
                <div className="absolute top-6 left-5 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-accent-teal/40 bg-charcoal text-accent-teal md:left-6">
                  <Briefcase size={18} />
                </div>
                <div className="glass rounded-2xl p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium uppercase tracking-wider text-gray-500">
                      {item.period}
                    </span>
                    {item.badge && (
                      <span className="rounded-full bg-accent-teal/15 px-2.5 py-1 text-xs font-semibold text-accent-teal">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display mt-2 text-lg font-semibold text-white">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-accent-teal">
                    {item.organization}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-gray-400">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
