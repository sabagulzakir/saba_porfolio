import { motion } from "framer-motion";
import { GitHubIcon, LinkedInIcon } from "./ui/SocialIcons";
import { personalInfo } from "../data/portfolio";

const socialLinks = [
  { icon: GitHubIcon, href: personalInfo.social.github, label: "GitHub" },
  { icon: LinkedInIcon, href: personalInfo.social.linkedin, label: "LinkedIn" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-charcoal-light/50 py-10">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <motion.div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm text-gray-500"
          >
            © {year} {personalInfo.fullName}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex gap-4"
          >
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }}
                aria-label={social.label}
                className="text-gray-500 transition-colors hover:text-accent-teal"
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
