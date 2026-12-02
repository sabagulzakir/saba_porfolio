import { motion } from "framer-motion";
import { Code2, Brain, BarChart3, Layout } from "lucide-react";
import { skills } from "../data/portfolio";
import SectionTitle from "./ui/SectionTitle";
import GlassCard from "./ui/GlassCard";
import ProgressBar from "./ui/ProgressBar";

const categoryIcons = {
  Programming: Code2,
  "AI & ML": Brain,
  Data: BarChart3,
  Development: Layout,
};

export default function Skills() {
  const categories = [...new Set(skills.map((s) => s.category))];

  return (
    <section id="skills" className="section-padding bg-charcoal-light/30">
      <motion.div className="container-custom">
        <SectionTitle subtitle="What I work with" title="Skills & Expertise" />

        <div className="grid gap-8 lg:grid-cols-2">
          <GlassCard className="space-y-6">
            <h3 className="font-display text-lg font-semibold text-white">
              Technical Proficiency
            </h3>
            {skills.map((skill, index) => (
              <ProgressBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
                delay={index * 0.08}
              />
            ))}
          </GlassCard>

          <div className="grid gap-4 sm:grid-cols-2">
            {categories.map((category, catIndex) => {
              const Icon = categoryIcons[category] || Code2;
              const categorySkills = skills.filter((s) => s.category === category);

              return (
                <GlassCard key={category} delay={catIndex * 0.1}>
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-teal/20 p-3"
                  >
                    <Icon className="text-accent-teal" size={24} />
                  </motion.div>
                  <h4 className="font-display mb-3 font-semibold text-white">
                    {category}
                  </h4>
                  <ul className="space-y-2">
                    {categorySkills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-gray-400">{skill.name}</span>
                        <span className="font-medium text-accent-blue">
                          {skill.level}%
                        </span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
