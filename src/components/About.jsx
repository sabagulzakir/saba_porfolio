import { motion } from "framer-motion";
import { GraduationCap, Target, Sparkles } from "lucide-react";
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

        <motion.div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <GlassCard delay={0.1}>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="mb-4 inline-flex rounded-xl bg-accent-blue/10 p-3 text-accent-blue"
            >
              <GraduationCap size={28} />
            </motion.div>
            <h3 className="font-display mb-3 text-xl font-semibold text-white">
              Education
            </h3>
            <p className="font-medium text-accent-teal">{about.education.degree}</p>
            <p className="mt-1 text-gray-400">{about.education.university}</p>
            <p className="mt-2 text-sm text-gray-500">
              {about.education.period} · CGPA: {about.education.gpa}
            </p>
          </GlassCard>

          <GlassCard delay={0.2}>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="mb-4 inline-flex rounded-xl bg-accent-teal/10 p-3 text-accent-teal"
            >
              <Target size={28} />
            </motion.div>
            <h3 className="font-display mb-3 text-xl font-semibold text-white">
              Career Goals
            </h3>
            <p className="leading-relaxed text-gray-400">{about.careerGoals}</p>
          </GlassCard>

          <GlassCard delay={0.3} className="md:col-span-2 lg:col-span-1">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-accent-blue/10 to-accent-teal/10 p-3 text-accent-blue"
            >
              <Sparkles size={28} />
            </motion.div>
            <h3 className="font-display mb-4 text-xl font-semibold text-white">
              Personal Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {about.personalSkills.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.05 }}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300 transition-colors hover:border-accent-teal/50 hover:text-accent-teal"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
