import { motion } from "framer-motion";
import { projectGroups } from "../data/portfolio";
import SectionTitle from "./ui/SectionTitle";
import GlassCard from "./ui/GlassCard";

function ProjectCard({ project, delay }) {
  return (
    <GlassCard delay={delay} padded={false} className="flex flex-col overflow-hidden">
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={project.image}
          alt=""
          className="h-full w-full object-cover"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.45 }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold leading-snug text-white">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">{project.description}</p>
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
