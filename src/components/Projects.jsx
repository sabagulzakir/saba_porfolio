import { motion } from "framer-motion";
import {
  ExternalLink,
  HeartPulse,
  Activity,
  Scan,
  Utensils,
  Shield,
  Languages,
  Leaf,
  Brain,
  Eye,
  Wifi,
} from "lucide-react";
import { GitHubIcon } from "./ui/SocialIcons";
import { projectGroups } from "../data/portfolio";
import SectionTitle from "./ui/SectionTitle";
import GlassCard from "./ui/GlassCard";

const iconMap = {
  "heart-pulse": HeartPulse,
  activity: Activity,
  scan: Scan,
  utensils: Utensils,
  shield: Shield,
  languages: Languages,
  leaf: Leaf,
  brain: Brain,
  eye: Eye,
  wifi: Wifi,
};

function ProjectCard({ project, delay }) {
  const Icon = iconMap[project.icon] || Activity;

  return (
    <GlassCard delay={delay} className="flex flex-col">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="rounded-xl bg-accent-teal/10 p-3 text-accent-teal">
          <Icon size={22} />
        </div>
        {project.upcoming && (
          <span className="rounded-full bg-accent-blue/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-blue">
            Upcoming
          </span>
        )}
      </div>
      <h3 className="font-display text-lg font-semibold leading-snug text-white">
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
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-gray-300 transition-colors hover:border-accent-blue hover:text-accent-blue"
        >
          <GitHubIcon size={16} />
          GitHub
        </motion.a>
        <motion.a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue to-accent-teal px-4 py-2.5 text-sm font-medium text-white"
        >
          <ExternalLink size={16} />
          Demo
        </motion.a>
      </div>
    </GlassCard>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <SectionTitle subtitle="Selected work" title="Projects" />

        <div className="space-y-14">
          {projectGroups.map((group) => (
            <div key={group.id}>
              <h3 className="font-display mb-6 text-sm font-semibold uppercase tracking-widest text-accent-teal">
                {group.label}
              </h3>
              <div className="grid gap-6 md:grid-cols-2">
                {group.projects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} delay={index * 0.06} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
