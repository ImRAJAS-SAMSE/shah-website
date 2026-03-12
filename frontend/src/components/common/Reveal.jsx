import { motion } from "framer-motion";

/**
 * Wraps children with a fade-up animation triggered on viewport entry.
 * Props: delay (s), duration (s), y (start offset px), className
 */
export default function Reveal({
  children,
  delay = 0,
  duration = 0.7,
  y = 40,
  className = "",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
