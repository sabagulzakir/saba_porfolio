import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Mail, MapPin, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./ui/SocialIcons";
import { personalInfo } from "../data/portfolio";
import SectionTitle from "./ui/SectionTitle";
import GlassCard from "./ui/GlassCard";

const socialLinks = [
  { icon: GitHubIcon, href: personalInfo.social.github, label: "GitHub" },
  { icon: LinkedInIcon, href: personalInfo.social.linkedin, label: "LinkedIn" },
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formState;

    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Hello Saba,\n\n${message}\n\n— ${name}\n${email}`
    )}`;

    const anchor = document.createElement("a");
    anchor.href = mailtoUrl;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.location,
      href: null,
    },
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <SectionTitle subtitle="Let's connect" title="Get In Touch" />

        <div className="grid gap-10 lg:grid-cols-5">
          <motion.div className="space-y-6 lg:col-span-2">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="leading-relaxed text-gray-400"
            >
              Open to internships, collaborations, and project ideas. Use the form below —
              it opens your email client with the message ready to send.
            </motion.p>

            {contactInfo.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    className="glass group flex items-center gap-4 rounded-2xl p-4 transition-all hover:border-accent-teal/30"
                  >
                    <div className="rounded-xl bg-accent-blue/10 p-3 text-accent-blue transition-colors group-hover:bg-accent-teal/10 group-hover:text-accent-teal">
                      <item.icon size={22} />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                        {item.label}
                      </p>
                      <p className="text-gray-200">{item.value}</p>
                    </div>
                  </a>
                ) : (
                  <div className="glass flex items-center gap-4 rounded-2xl p-4">
                    <div className="rounded-xl bg-accent-blue/10 p-3 text-accent-blue">
                      <item.icon size={22} />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                        {item.label}
                      </p>
                      <p className="text-gray-200">{item.value}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}

            <motion.a
              href={personalInfo.resume}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue to-accent-teal px-5 py-3 text-sm font-semibold text-white"
            >
              <Download size={18} />
              Download Resume
            </motion.a>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex gap-3 pt-2"
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                  className="rounded-xl border border-white/10 bg-white/5 p-3 text-gray-400 transition-colors hover:border-accent-blue hover:text-accent-blue"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <GlassCard className="lg:col-span-3" hover={false}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-400">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-charcoal/50 px-4 py-3 text-white outline-none transition-all focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-400">
                    Your Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-charcoal/50 px-4 py-3 text-white outline-none transition-all focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-medium text-gray-400">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formState.subject}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-charcoal/50 px-4 py-3 text-white outline-none transition-all focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20"
                  placeholder="Project inquiry"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-400">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-xl border border-white/10 bg-charcoal/50 px-4 py-3 text-white outline-none transition-all focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20"
                  placeholder="Write your message here..."
                />
              </div>

              <p className="text-xs text-gray-500">
                Your message will be addressed to {personalInfo.email}.
              </p>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={submitted}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue to-accent-teal px-6 py-3.5 font-semibold text-white shadow-lg shadow-accent-blue/25 transition-all hover:shadow-accent-teal/30 disabled:opacity-70 sm:w-auto"
              >
                {submitted ? (
                  "Opening Email..."
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
