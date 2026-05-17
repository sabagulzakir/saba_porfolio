import { motion } from "framer-motion";

const variants = {
  primary:
    "bg-gradient-to-r from-accent-blue to-accent-teal text-white shadow-lg shadow-accent-blue/25 hover:shadow-accent-teal/30",
  outline:
    "border border-white/20 bg-transparent text-white hover:border-accent-blue hover:bg-accent-blue/10",
  ghost: "bg-white/5 text-white hover:bg-white/10",
};

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  icon: Icon,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-medium transition-all duration-300";

  const content = (
    <>
      {Icon && <Icon size={18} />}
      {children}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className={`${base} ${variants[variant]} ${className}`}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {content}
    </motion.button>
  );
}
