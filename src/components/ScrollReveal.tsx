import { ReactNode, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

const MOTION_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealTextMask({ children, className = '', delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, delay, ease: MOTION_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function RevealBlock({ children, className = '', delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 36, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollAccentLine({ className = '' }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 90%', 'end 45%'],
  });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <div ref={ref} className={`h-[2px] w-full overflow-hidden bg-indigo-950/12 dark:bg-indigo-950/70 ${className}`}>
      <motion.div
        style={prefersReducedMotion ? undefined : { scaleX }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#1D4ED8] via-[#4F46E5] to-[#7C3AED]"
      />
    </div>
  );
}
