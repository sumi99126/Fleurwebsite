import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCursor } from '../context/CursorContext';

export const CustomCursor: React.FC = () => {
  const { cursorType } = useCursor();
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Motion values for the cursor position
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring configurations for smooth lag effect
  // Outer ring: slower, smoother spring
  const ringX = useSpring(mouseX, { damping: 30, stiffness: 180, mass: 0.6 });
  const ringY = useSpring(mouseY, { damping: 30, stiffness: 180, mass: 0.6 });

  // Inner dot: faster, tighter spring
  const dotX = useSpring(mouseX, { damping: 45, stiffness: 450, mass: 0.2 });
  const dotY = useSpring(mouseY, { damping: 45, stiffness: 450, mass: 0.2 });

  useEffect(() => {
    // Detect mobile / touch devices
    const detectMobile = () => {
      const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(isTouch || window.innerWidth < 1024);
    };

    detectMobile();
    window.addEventListener('resize', detectMobile);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Cast MouseMoveEvent details
    window.addEventListener('mousemove', handleMouseMove as any);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('resize', detectMobile);
      window.removeEventListener('mousemove', handleMouseMove as any);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  // Hide cursor on touch devices
  if (isMobile || cursorType === 'hidden' || !isVisible) {
    return null;
  }

  // Variant styles based on cursorType
  const ringVariants = {
    default: {
      width: 40,
      height: 40,
      backgroundColor: 'transparent',
      borderColor: 'rgba(17, 17, 17, 0.15)',
    },
    hover: {
      width: 70,
      height: 70,
      backgroundColor: 'rgba(244, 239, 233, 0.4)', // Soft warm light accent fill
      borderColor: '#111111',
    },
    text: {
      width: 60,
      height: 60,
      backgroundColor: 'transparent',
      borderColor: '#2C3E30', // Green accent
    }
  };

  const dotVariants = {
    default: {
      scale: 1,
      backgroundColor: '#111111',
    },
    hover: {
      scale: 0, // Shrink dot completely on hover for a cleaner look
      backgroundColor: '#111111',
    },
    text: {
      scale: 1.5,
      backgroundColor: '#2C3E30',
    }
  };

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          position: 'fixed',
          top: 0,
          left: 0,
          borderRadius: '50%',
          borderWidth: '1px',
          borderStyle: 'solid',
          pointerEvents: 'none',
          zIndex: 9999,
        }}
        variants={ringVariants}
        animate={cursorType}
        transition={{ type: 'spring', damping: 25, stiffness: 220, mass: 0.5 }}
      />

      {/* Inner Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          position: 'fixed',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 10000,
        }}
        variants={dotVariants}
        animate={cursorType}
        transition={{ type: 'spring', damping: 30, stiffness: 350 }}
      />
    </>
  );
};
