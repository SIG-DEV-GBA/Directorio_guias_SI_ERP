import { motion } from 'framer-motion';
import './Logo.css';

export default function Logo() {
  return (
    <motion.div
      className="logo-container"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="logo-content">
        {/* S con marco */}
        <motion.div
          className="logo-icon"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <div className="icon-border">
            <span className="icon-letter">S</span>
          </div>
          <div className="icon-glow"></div>
        </motion.div>

        {/* Texto principal */}
        <div className="logo-text">
          <motion.div
            className="logo-line-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <span className="text-orange">olidaridad</span>
          </motion.div>
          <motion.div
            className="logo-line-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <span className="text-i-box">
              <span className="i-border">i</span>
            </span>
            <span className="text-green">nter</span>
            <span className="text-orange">g</span>
            <span className="text-green">eneracional</span>
          </motion.div>
        </div>
      </div>

      {/* Glow effect */}
      <motion.div
        className="logo-glow-effect"
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
}