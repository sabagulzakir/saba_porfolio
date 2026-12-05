import { motion } from "framer-motion";
import { BookOpen, Scan, Users } from "lucide-react";
import { about } from "../data/portfolio";
import SectionTitle from "./ui/SectionTitle";
import GlassCard from "./ui/GlassCard";

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <SectionTitle subtitle="Get to know me" title="About Me" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass mb-10 rounded-2xl p-8"
        >
          <p className="text-center text-lg leading-relaxed text-gray-300 lg:text-left">
            {about.bio}
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          <GlassCard delay={0.1}>
            <div className="mb-4 inline-flex rounded-xl bg-accent-blue/10 p-3 text-accent-blue">
              <Scan size={28} />
            </div>
            <h3 className="font-display mb-3 text-xl font-semibold text-white">Focus</h3>
            <ul className="space-y-2 text-sm leading-relaxed text-gray-400">
              {about.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard delay={0.2}>
            <div className="mb-4 inline-flex rounded-xl bg-accent-teal/10 p-3 text-accent-teal">
              <BookOpen size={28} />
            </div>
            <h3 className="font-display mb-3 text-xl font-semibold text-white">
              Published Research
            </h3>
            <p className="text-sm leading-relaxed text-gray-400">
              Three abstracts published at GSTMC-26 cover brain tumor MRI classification
              (3rd Position), a review of CNNs, Vision Transformers, and hybrid models in
              medical imaging, and explainable deep learning for IoT traffic analysis.
            </p>
          </GlassCard>

          <GlassCard delay={0.3}>
            <div className="mb-4 inline-flex rounded-xl bg-accent-blue/10 p-3 text-accent-blue">
              <Users size={28} />
            </div>
            <h3 className="font-display mb-4 text-xl font-semibold text-white">
              Soft skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {about.softSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
