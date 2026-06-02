import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  // Position motion values
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth springs for dot movement (magnetic feel)
  const springConfig = { damping: 28, stiffness: 380, mass: 0.3 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Only activate cursor if pointer is fine (desktop mouse)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return;

    // Add body class for default cursor removal
    document.body.classList.add('custom-cursor-active');

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    // Dynamic hover listeners for links/buttons/inputs (Magnetic Scaling)
    const addHoverListeners = () => {
      const targets = document.querySelectorAll(
        'a, button, input, textarea, select, [role="button"], .hover-target'
      );
      
      const onHoverStart = () => setIsHovered(true);
      const onHoverEnd = () => setIsHovered(false);

      targets.forEach((target) => {
        target.addEventListener('mouseenter', onHoverStart);
        target.addEventListener('mouseleave', onHoverEnd);
      });

      return () => {
        targets.forEach((target) => {
          target.removeEventListener('mouseenter', onHoverStart);
          target.removeEventListener('mouseleave', onHoverEnd);
        });
      };
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // Initial attach
    let cleanupHover = addHoverListeners();

    // Recheck for dynamically rendered elements
    const observer = new MutationObserver(() => {
      if (cleanupHover) cleanupHover();
      cleanupHover = addHoverListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      observer.disconnect();
      if (cleanupHover) cleanupHover();
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] shadow-[0_0_10px_rgba(139,92,246,0.5)]"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        translateX: '-50%',
        translateY: '-50%',
        scale: isHovered ? 2 : isClicked ? 0.75 : 1,
        backgroundColor: isHovered ? '#6366F1' : '#8B5CF6',
        boxShadow: isHovered 
          ? '0 0 15px rgba(99, 102, 241, 0.8)' 
          : '0 0 10px rgba(139, 92, 246, 0.6)',
      }}
    />
  );
};

export default CustomCursor;
