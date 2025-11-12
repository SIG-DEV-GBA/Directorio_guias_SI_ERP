import { motion } from 'framer-motion';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.6 }}
    >
      <div className="footer-content">
        {/* Logo pequeño */}
        <div className="footer-logo">
          <div className="footer-icon-border">
            <span className="footer-icon-letter">S</span>
          </div>
          <div className="footer-text">
            <span className="footer-orange">S</span>
            <span className="footer-orange">olidaridad</span>
            {' '}
            <span className="footer-i-border">i</span>
            <span className="footer-green">ntergeneracional</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-copyright">
          <p>© {currentYear} Solidaridad Intergeneracional. Todos los derechos reservados.</p>
        </div>

        {/* Links opcionales */}
        <div className="footer-links">
          <a href="#" className="footer-link">Política de Privacidad</a>
          <span className="footer-separator">·</span>
          <a href="#" className="footer-link">Términos de Uso</a>
        </div>
      </div>

      {/* Gradient line */}
      <div className="footer-gradient-line" />
    </motion.footer>
  );
}