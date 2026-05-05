import { motion } from 'framer-motion';

export function GlassCard({ children, className = '', delay = 0 }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -3 }}
      className={`glass rounded-lg shadow-glow ${className}`}
    >
      {children}
    </motion.section>
  );
}

