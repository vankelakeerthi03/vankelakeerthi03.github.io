import { useCallback } from 'react';

/**
 * Glassmorphic container with mouse-following radial border & surface spotlight.
 */
export function SpotlightCard({
  as: Component = 'div',
  className = '',
  children,
  onMouseMove,
  ...props
}) {
  const handleMove = useCallback(
    (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      e.currentTarget.style.setProperty('--mx', `${x}%`);
      e.currentTarget.style.setProperty('--my', `${y}%`);
      if (onMouseMove) onMouseMove(e);
    },
    [onMouseMove]
  );

  return (
    <Component className={`glass-card ${className}`.trim()} onMouseMove={handleMove} {...props}>
      {children}
    </Component>
  );
}
