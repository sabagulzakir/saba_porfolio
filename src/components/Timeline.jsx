import { motion } from "framer-motion";
import { GraduationCap, Award, Users, ExternalLink, BookOpen } from "lucide-react";
import { timeline } from "../data/portfolio";
import SectionTitle from "./ui/SectionTitle";

const typeConfig = {
  education: { icon: GraduationCap, color: "text-accent-blue", bg: "bg-accent-blue/10" },
  certification: { icon: Award, color: "text-accent-teal", bg: "bg-accent-teal/10" },
  workshop: { icon: Users, color: "text-purple-400", bg: "bg-purple-400/10" },
  research: { icon: BookOpen, color: "text-accent-teal", bg: "bg-accent-teal/10" },
};

export default function Timeline() {
  return (
    <section id="experience" className="section-padding bg-charcoal-light/30">
      <div className="container-custom">
        <SectionTitle subtitle="My journey" title="Experience & Education" />

        <div className="relative mx-auto max-w-3xl">
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute left-6 top-0 w-0.5 bg-gradient-to-b from-accent-blue via-accent-teal to-accent-blue md:left-1/2 md:-translate-x-px"
          />

          {timeline.map((item, index) => {
            const config = typeConfig[item.type] || typeConfig.education;
            const Icon = config.icon;
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`relative mb-12 flex items-start gap-6 md:gap-0 ${
                  isLeft ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="hidden w-1/2 md:block" />

                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className={`absolute left-6 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-charcoal ${config.bg} md:left-1/2`}
                >
                  <Icon size={20} className={config.color} />
                </motion.div>

                <div
                  className={`ml-16 w-full md:ml-0 md:w-1/2 ${
                    isLeft ? "md:pr-12 md:text-right" : "md:pl-12"
                  }`}
                >
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="glass rounded-2xl p-6 transition-shadow hover:shadow-xl hover:shadow-accent-blue/5"
                  >
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${config.bg} ${config.color}`}
                    >
                      {item.type}
                    </span>
                    <h3 className="font-display mt-3 text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent-teal">
                      {item.organization}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">{item.period}</p>
                    <p className="mt-3 text-sm leading-relaxed text-gray-400">
                      {item.description}
                    </p>
                    {item.certificateUrl && (
                      <a
                        href={item.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue transition-colors hover:text-accent-teal"
                      >
                        <ExternalLink size={14} />
                        View Certificate
                      </a>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
