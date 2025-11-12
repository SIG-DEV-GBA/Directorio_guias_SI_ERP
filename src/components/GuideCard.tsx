import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import './GuideCard.css';

interface GuideCardProps {
  title: string;
  subtitle?: string;
  url: string;
  imageUrl: string;
  primaryColor?: string;
  secondaryColor?: string;
  badge?: string;
  badgeColor?: string;
}

export default function GuideCard({
  title,
  subtitle = "",
  url,
  imageUrl,
  primaryColor = "#6366f1",
  secondaryColor = "#8b5cf6",
  badge = "",
  badgeColor = "#10b981"
}: GuideCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 300, damping: 30 });

  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !isHovered) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xPercentage = x / width - 0.5;
    const yPercentage = y / height - 0.5;

    mouseX.set(xPercentage);
    mouseY.set(yPercentage);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-link"
    >
      <motion.div
        ref={cardRef}
        className="premium-card"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.02 }}
      >
        {/* Mesh Gradient Background */}
        <div className="mesh-bg">
          <div
            className="mesh-gradient"
            style={{
              background: `
                radial-gradient(at 20% 30%, ${primaryColor}40 0px, transparent 50%),
                radial-gradient(at 80% 70%, ${secondaryColor}40 0px, transparent 50%),
                radial-gradient(at 40% 80%, ${primaryColor}20 0px, transparent 50%),
                linear-gradient(135deg, ${primaryColor}15 0%, ${secondaryColor}15 100%)
              `,
            }}
          />
        </div>

        {/* Noise Texture */}
        <div className="noise-texture" />

        {/* Floating Badge */}
        {badge && (
          <motion.div
            className="floating-badge"
            style={{ backgroundColor: badgeColor }}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          >
            <span>{badge}</span>
          </motion.div>
        )}

        {/* Content Container */}
        <div className="card-content-wrapper">
          {/* Image with Parallax */}
          <motion.div
            className="image-parallax"
            style={{
              transformStyle: "preserve-3d",
              transform: "translateZ(60px)",
            }}
          >
            <motion.div
              className="image-float"
              animate={isHovered ? {
                y: [0, -10, 0],
              } : {
                y: 0,
              }}
              transition={{
                duration: 3,
                repeat: isHovered ? Infinity : 0,
                ease: "easeInOut",
              }}
            >
              <img src={imageUrl} alt={title} className="premium-image" />
            </motion.div>

            {/* Light Orb Effect */}
            <motion.div
              className="light-orb"
              animate={isHovered ? {
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              } : {
                scale: 1,
                opacity: 0.3,
              }}
              transition={{
                duration: 2,
                repeat: isHovered ? Infinity : 0,
                ease: "easeInOut",
              }}
            />
          </motion.div>

          {/* Text Content */}
          <div className="text-content-modern">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="modern-title">{title}</h3>
              {subtitle && <p className="modern-subtitle">{subtitle}</p>}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              className="cta-container"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <div className="cta-button">
                <span>Explorar guía</span>
                <motion.svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  whileHover={{ x: 3, y: -3 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <path
                    d="M7 17L17 7M17 7H7M17 7V17"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Glow Border Effect */}
        <motion.div
          className="glow-border"
          style={{
            background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
          }}
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />

        {/* Glass Shine */}
        <div className="glass-shine" />
      </motion.div>
    </a>
  );
}