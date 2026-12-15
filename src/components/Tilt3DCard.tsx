import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  onClick?: () => void;
}

/**
 * Aceternity UI / Magic UI inspired interactive 3D perspective card
 * Powered by motion/react spring physics + dynamic specular spotlight
 */
export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  maxTilt = 7,
  glare = true,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spotPos, setSpotPos] = useState({ x: 50, y: 50, active: false });

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 280, damping: 24, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 280, damping: 24, mass: 0.5 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    x.set(px - 0.5);
    y.set(py - 0.5);
    if (glare) {
      setSpotPos({ x: px * 100, y: py * 100, active: true });
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    if (glare) {
      setSpotPos((prev) => ({ ...prev, active: false }));
    }
  };

  return (
    <motion.div
      ref={cardRef}
      className={`tilt-3d-shell ${className}`}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 950,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {children}
      {glare && (
        <div
          className="tilt-3d-glare"
          style={{
            opacity: spotPos.active ? 1 : 0,
            background: `radial-gradient(280px circle at ${spotPos.x}% ${spotPos.y}%, rgba(255, 255, 255, 0.24), transparent 68%)`,
          }}
          aria-hidden="true"
        />
      )}
    </motion.div>
  );
};
