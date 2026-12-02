import { motion } from "framer-motion";
import {
  ExternalLink,
  Landmark,
  Gamepad2,
  Database,
  Binary,
  HeartPulse,
  Scan,
  Activity,
  Brain,
  Heart,
  Droplets,
} from "lucide-react";
import { GitHubIcon } from "./ui/SocialIcons";
import { projects } from "../data/portfolio";
import SectionTitle from "./ui/SectionTitle";
import GlassCard from "./ui/GlassCard";

const iconMap = {
  landmark: Landmark,
  gamepad2: Gamepad2,
  database: Database,
  binary: Binary,
  "heart-pulse": HeartPulse,
  scan: Scan,
  activity: Activity,
  brain: Brain,
  heart: Heart,
  droplets: Droplets,
};

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <SectionTitle subtitle="My work" title="Featured Projects" />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = iconMap[project.icon] || Database;

            return (
              <GlassCard
                key={project.id}
                delay={index * 0.1}
                className="group flex flex-col overflow-hidden p-0"
              >
                <div className="relative overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <motion.div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className="absolute right-4 top-4 rounded-xl bg-charcoal/80 p-3 text-accent-teal backdrop-blur-sm"
                  >
                    <Icon size={24} />
                  </motion.div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-accent-blue/10 px-2.5 py-1 text-xs font-medium text-accent-blue"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex gap-3">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-gray-300 transition-colors hover:border-accent-blue hover:text-accent-blue"
                    >
                      <GitHubIcon size={16} />
                      GitHub
                    </motion.a>
                    {project.demo && (
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue to-accent-teal px-4 py-2.5 text-sm font-medium text-white"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </motion.a>
                    )}
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
