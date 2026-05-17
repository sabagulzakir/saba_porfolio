import { motion } from "framer-motion";

export default function GlassCard({
  children,
  className = "",
  hover = true,
  delay = 0,
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -6, transition: { duration: 0.25 } } : undefined}
      className={`glass rounded-2xl p-6 shadow-xl transition-shadow duration-300 ${
        hover ? "hover:shadow-accent-blue/10 hover:shadow-2xl" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
