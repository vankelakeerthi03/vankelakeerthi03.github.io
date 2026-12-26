import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Ambient pointer-following neon aura on desktop devices with fine pointers.
 */
export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(-300);
  const x = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.4 });

  useEffect(() => {
    const canTrack =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canTrack) return;

    setEnabled(true);
    const onMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [rawX, rawY]);

  if (!enabled) return null;

  return <motion.div className="cursor-glow" style={{ left: x, top: y }} aria-hidden="true" />;
}
