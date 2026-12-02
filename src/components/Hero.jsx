import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./ui/SocialIcons";
import { personalInfo } from "../data/portfolio";
import Button from "./ui/Button";
import TypingAnimation from "./ui/TypingAnimation";

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center section-padding pt-32"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.6 }}
        className="container-custom grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16"
      >
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.7 }}
            className="mb-4 text-sm font-medium uppercase tracking-widest text-accent-teal"
          >
            Hi there
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.8 }}
            className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Hi, I&apos;m{" "}
            <span className="gradient-text">{personalInfo.fullName}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9 }}
            className="mx-auto mt-4 max-w-xl text-base font-medium leading-relaxed text-gray-300 sm:text-lg lg:mx-0"
          >
            {personalInfo.title}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3 }}
            className="mt-3 text-lg text-gray-400 sm:text-xl"
          >
            <TypingAnimation words={personalInfo.typingRoles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-400 lg:mx-0 lg:text-lg"
          >
            {personalInfo.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.1 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <Button onClick={() => scrollTo("projects")}>View Projects</Button>
            <Button variant="outline" onClick={() => scrollTo("contact")}>
              Contact Me
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.2 }}
            className="mt-8 flex items-center justify-center gap-4 lg:justify-start"
          >
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl p-3 text-gray-400 transition-all hover:bg-white/10 hover:text-accent-blue"
              aria-label="GitHub"
            >
              <GitHubIcon size={22} />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl p-3 text-gray-400 transition-all hover:bg-white/10 hover:text-accent-teal"
              aria-label="LinkedIn"
            >
              <LinkedInIcon size={22} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.8, duration: 0.8, type: "spring" }}
          className="order-1 flex justify-center lg:order-2"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-accent-blue to-accent-teal opacity-30 blur-2xl" />
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-accent-blue to-accent-teal opacity-60" />
            <div
              className="relative flex h-64 w-64 items-center justify-center rounded-full bg-charcoal text-5xl font-bold tracking-wide text-white ring-4 ring-charcoal sm:h-80 sm:w-80 sm:text-6xl lg:h-96 lg:w-96"
              aria-hidden="true"
            >
              <span className="gradient-text">{personalInfo.initials}</span>
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-6 rounded-full border border-dashed border-accent-blue/30"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5 }}
        onClick={() => scrollTo("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 transition-colors hover:text-accent-teal"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={28} />
        </motion.div>
      </motion.button>
    </section>
  );
}
