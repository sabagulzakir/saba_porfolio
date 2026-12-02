import { motion } from "framer-motion";

export default function ProgressBar({ name, level, delay = 0 }) {
  return (
    <div className="group">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay }}
        className="mb-2 flex items-center justify-between"
      >
        <span className="pr-3 text-sm font-medium leading-snug text-gray-200 transition-colors group-hover:text-accent-teal">
          {name}
        </span>
        <span className="text-sm font-semibold text-accent-blue">{level}%</span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: delay + 0.1 }}
        className="h-2.5 overflow-hidden rounded-full bg-charcoal-lighter"
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: delay + 0.2, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-teal"
        />
      </motion.div>
    </div>
  );
}
