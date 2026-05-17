import { motion } from "framer-motion";

export default function SectionTitle({ subtitle, title, align = "center" }) {
  const alignClass =
    align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={`mb-14 max-w-2xl ${alignClass}`}
    >
      <span className="font-display text-sm font-semibold uppercase tracking-widest text-accent-teal">
        {subtitle}
      </span>
      <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
        {title.split(" ").map((word, i) =>
          i === title.split(" ").length - 1 ? (
            <span key={i} className="gradient-text">
              {word}
            </span>
          ) : (
            <span key={i}>{word} </span>
          )
        )}
      </h2>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className={`mt-4 h-1 rounded-full bg-gradient-to-r from-accent-blue to-accent-teal ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
    </motion.div>
  );
}
