import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface DynamicBackgroundProps {
  theme: 'light' | 'dark';
}

type AccentTone = 'blueDeep' | 'blue' | 'indigo' | 'purple';

interface GrowthTip {
  x: number;
  y: number;
  angle: number;
  speed: number;
  radius: number;
  generation: number;
  stepsRemaining: number;
  curveBias: number;
  seed: number;
  tone: AccentTone;
}

interface OrganicSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  radius: number;
  tone: AccentTone;
  hasNode: boolean;
  nodeRadius: number;
  createdAt: number;
  ttl: number;
}

interface BloomCluster {
  x: number;
  y: number;
  radius: number;
  tone: AccentTone;
  createdAt: number;
  ttl: number;
}

interface SporeMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  bokeh: boolean;
  tone: AccentTone;
  phase: number;
}

export function DynamicBackground({ theme }: DynamicBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const isDark = theme === 'dark';

  const topWashY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const midWashY = useTransform(scrollYProgress, [0, 1], ['0%', '-22%']);
  const lowWashY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const pointer = { x: width * 0.5, y: height * 0.4, active: false };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const segments: OrganicSegment[] = [];
    const blooms: BloomCluster[] = [];
    const tips: GrowthTip[] = [];

    const MAX_SEGMENTS = 780;
    const MAX_BLOOMS = 110;
    const MAX_TIPS = 18;

    const pickTone = (): AccentTone => {
      const r = Math.random();
      if (r < 0.28) return 'blueDeep';
      if (r < 0.56) return 'blue';
      if (r < 0.78) return 'indigo';
      return 'purple';
    };

    const spawnColony = (now: number, startX?: number, startY?: number) => {
      // Spawn predominantly near perimeter & asymmetrical macro corners like title sequence
      let x = startX;
      let y = startY;
      let baseAngle = Math.random() * Math.PI * 2;

      if (x === undefined || y === undefined) {
        const edge = Math.floor(Math.random() * 5);
        if (edge === 0) {
          x = -10;
          y = height * (0.15 + Math.random() * 0.7);
          baseAngle = (Math.random() - 0.5) * 0.9;
        } else if (edge === 1) {
          x = width + 10;
          y = height * (0.15 + Math.random() * 0.7);
          baseAngle = Math.PI + (Math.random() - 0.5) * 0.9;
        } else if (edge === 2) {
          x = width * (0.15 + Math.random() * 0.7);
          y = height + 10;
          baseAngle = -Math.PI / 2 + (Math.random() - 0.5) * 0.9;
        } else if (edge === 3) {
          x = width * (0.15 + Math.random() * 0.7);
          y = -10;
          baseAngle = Math.PI / 2 + (Math.random() - 0.5) * 0.9;
        } else {
          x = width * (0.18 + Math.random() * 0.64);
          y = height * (0.2 + Math.random() * 0.6);
          baseAngle = Math.random() * Math.PI * 2;
        }
      }

      const tone = pickTone();
      const branches = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < branches; i++) {
        if (tips.length >= MAX_TIPS) break;
        tips.push({
          x,
          y,
          angle: baseAngle + (i - (branches - 1) / 2) * (0.45 + Math.random() * 0.35),
          speed: 2.2 + Math.random() * 1.6,
          radius: 7.5 + Math.random() * 6.5,
          generation: 0,
          stepsRemaining: 85 + Math.floor(Math.random() * 70),
          curveBias: (Math.random() - 0.5) * 0.06,
          seed: Math.random() * 100,
          tone,
        });
      }

      if (blooms.length < MAX_BLOOMS) {
        blooms.push({
          x,
          y,
          radius: 85 + Math.random() * 105,
          tone,
          createdAt: now,
          ttl: 13000 + Math.random() * 5000,
        });
      }
    };

    const sporeCount = Math.min(48, Math.max(24, Math.floor(width / 34)));
    const spores: SporeMote[] = Array.from({ length: sporeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.18 - Math.random() * 0.36,
      radius: idx % 4 === 0 ? 20 + Math.random() * 38 : 1.8 + Math.random() * 2.8,
      bokeh: idx % 4 === 0,
      tone: idx % 4 === 0 ? 'indigo' : idx % 3 === 0 ? 'purple' : idx % 2 === 0 ? 'blue' : 'blueDeep',
      phase: Math.random() * Math.PI * 2,
    }));

    const seedInitialGrowth = () => {
      const now = performance.now();
      for (let c = 0; c < 4; c++) {
        spawnColony(now);
      }
      // Pre-simulate ~95 steps so tendrils are organically present immediately on first paint
      for (let step = 0; step < 95; step++) {
        advanceGrowth(now - (95 - step) * 45, step * 0.15);
      }
    };

    const advanceGrowth = (now: number, tick: number) => {
      if (tips.length < 7 && Math.random() < 0.08) {
        spawnColony(now);
      }

      for (let i = tips.length - 1; i >= 0; i--) {
        const tip = tips[i];
        const prevX = tip.x;
        const prevY = tip.y;

        tip.angle += Math.sin(tick * 0.9 + tip.seed) * 0.09 + tip.curveBias;
        tip.x += Math.cos(tip.angle) * tip.speed;
        tip.y += Math.sin(tip.angle) * tip.speed;
        tip.stepsRemaining -= 1;

        const hasNode = Math.random() < 0.22;
        if (segments.length >= MAX_SEGMENTS) {
          segments.shift();
        }
        segments.push({
          x1: prevX,
          y1: prevY,
          x2: tip.x,
          y2: tip.y,
          radius: tip.radius,
          tone: tip.tone,
          hasNode,
          nodeRadius: tip.radius * (1.45 + Math.random() * 1.15),
          createdAt: now,
          ttl: 12000 + Math.random() * 6000,
        });

        // Organic bifurcation (Cordyceps-style branching)
        if (
          tip.generation < 3 &&
          tips.length < MAX_TIPS &&
          tip.stepsRemaining > 18 &&
          Math.random() < 0.068
        ) {
          const forkSide = Math.random() < 0.5 ? -1 : 1;
          tips.push({
            x: tip.x,
            y: tip.y,
            angle: tip.angle + forkSide * (0.42 + Math.random() * 0.48),
            speed: tip.speed * 0.92,
            radius: Math.max(2.4, tip.radius * 0.76),
            generation: tip.generation + 1,
            stepsRemaining: Math.floor(tip.stepsRemaining * 0.8),
            curveBias: (Math.random() - 0.5) * 0.08,
            seed: tip.seed + Math.random() * 20,
            tone: Math.random() < 0.25 ? pickTone() : tip.tone,
          });

          if (blooms.length < MAX_BLOOMS && Math.random() < 0.65) {
            blooms.push({
              x: tip.x,
              y: tip.y,
              radius: 42 + Math.random() * 62,
              tone: tip.tone,
              createdAt: now,
              ttl: 11000 + Math.random() * 4500,
            });
          }
        }

        const outOfBounds =
          tip.x < -80 || tip.x > width + 80 || tip.y < -80 || tip.y > height + 80;
        if (tip.stepsRemaining <= 0 || outOfBounds) {
          if (blooms.length < MAX_BLOOMS && !outOfBounds) {
            blooms.push({
              x: tip.x,
              y: tip.y,
              radius: 28 + Math.random() * 44,
              tone: tip.tone,
              createdAt: now,
              ttl: 10000 + Math.random() * 4000,
            });
          }
          tips.splice(i, 1);
        }
      }
    };

    const getToneColor = (tone: AccentTone, alpha: number) => {
      if (isDark) {
        switch (tone) {
          case 'blue':
            return `rgba(59, 130, 246, ${alpha.toFixed(3)})`;
          case 'indigo':
            return `rgba(129, 140, 248, ${alpha.toFixed(3)})`;
          case 'purple':
            return `rgba(168, 85, 247, ${alpha.toFixed(3)})`;
          default:
            return `rgba(96, 165, 250, ${alpha.toFixed(3)})`;
        }
      } else {
        switch (tone) {
          case 'blue':
            return `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
          case 'indigo':
            return `rgba(79, 70, 229, ${alpha.toFixed(3)})`;
          case 'purple':
            return `rgba(124, 58, 237, ${alpha.toFixed(3)})`;
          default:
            return `rgba(29, 78, 216, ${alpha.toFixed(3)})`;
        }
      }
    };

    seedInitialGrowth();

    const handleMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    let tick = 0;

    const renderFrame = () => {
      const now = performance.now();
      tick += 0.04;
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        advanceGrowth(now, tick);
      }

      // 1. Soft out-of-focus macro spore blooms (shallow DOF atmosphere)
      for (let i = blooms.length - 1; i >= 0; i--) {
        const b = blooms[i];
        const age = now - b.createdAt;
        if (!prefersReducedMotion && age > b.ttl) {
          blooms.splice(i, 1);
          continue;
        }
        const progress = prefersReducedMotion ? 0.5 : age / b.ttl;
        const envelope =
          progress < 0.15
            ? progress / 0.15
            : progress > 0.7
              ? (1 - progress) / 0.3
              : 1;
        const baseOpacity = isDark ? 0.18 : 0.13;
        const alpha = Math.max(0, baseOpacity * envelope);

        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
        grad.addColorStop(0, getToneColor(b.tone, alpha));
        grad.addColorStop(0.55, getToneColor(b.tone, alpha * 0.45));
        grad.addColorStop(1, getToneColor(b.tone, 0));

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Organic Tendrils & Cellular Mycelium Webbing
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = segments.length - 1; i >= 0; i--) {
        const s = segments[i];
        const age = now - s.createdAt;
        if (!prefersReducedMotion && age > s.ttl) {
          segments.splice(i, 1);
          continue;
        }
        const progress = prefersReducedMotion ? 0.45 : age / s.ttl;
        const fadeOut = progress > 0.72 ? (1 - progress) / 0.28 : 1;
        const fadeIn = progress < 0.06 ? progress / 0.06 : 1;
        const alpha = Math.max(0, (isDark ? 0.34 : 0.24) * fadeIn * fadeOut);

        ctx.strokeStyle = getToneColor(s.tone, alpha);
        ctx.lineWidth = s.radius;
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
        ctx.stroke();

        // Cellular spore nodules along organic veins
        if (s.hasNode) {
          ctx.fillStyle = getToneColor(s.tone, alpha * 0.92);
          ctx.beginPath();
          ctx.arc(s.x2, s.y2, s.nodeRadius * 0.72, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3. Drifting Macro Spores & Bokeh Dust Motes
      for (let i = 0; i < spores.length; i++) {
        const p = spores[i];
        if (!prefersReducedMotion) {
          p.phase += 0.02;
          p.x += p.vx + Math.sin(p.phase) * 0.14;
          p.y += p.vy;

          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170 && dist > 1) {
              p.x -= (dx / dist) * 0.35;
              p.y -= (dy / dist) * 0.35;
            }
          }

          if (p.y < -64) {
            p.y = height + 64;
            p.x = Math.random() * width;
          }
          if (p.x < -64) p.x = width + 64;
          if (p.x > width + 64) p.x = -64;
        }

        if (p.bokeh) {
          const alpha = isDark ? 0.19 : 0.14;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          grad.addColorStop(0, getToneColor(p.tone, alpha));
          grad.addColorStop(0.65, getToneColor(p.tone, alpha * 0.35));
          grad.addColorStop(1, getToneColor(p.tone, 0));
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const shimmer = 0.5 + 0.5 * Math.sin(p.phase * 1.4);
          const alpha = (isDark ? 0.42 : 0.34) * (0.55 + shimmer * 0.45);
          ctx.fillStyle = getToneColor(p.tone, alpha);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [prefersReducedMotion, isDark]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#EEF2FF] transition-colors duration-300 dark:bg-[#050816]"
    >
      {/* Subtle Paper Grain / Studio Texture */}
      <div className="bg-halftone-dots absolute inset-0 opacity-65 dark:opacity-50" />

      {/* Atmospheric Deep-Focus Color Washes (Blues & Purples) */}
      <motion.div
        style={{ y: topWashY }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 32, -20, 0],
                scale: [1, 1.08, 0.96, 1],
              }
        }
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-44 -left-28 h-[46rem] w-[46rem] rounded-full bg-[#2563EB]/22 blur-[150px] dark:bg-[#2563EB]/28"
      />

      <motion.div
        style={{ y: midWashY }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -34, 22, 0],
                scale: [1, 1.09, 0.95, 1],
              }
        }
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[18%] -right-32 h-[50rem] w-[50rem] rounded-full bg-[#7C3AED]/22 blur-[155px] dark:bg-[#7C3AED]/28"
      />

      <motion.div
        style={{ y: lowWashY }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 22, -16, 0],
                opacity: [0.55, 0.85, 0.55],
              }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[-10%] left-[22%] h-[34rem] w-[34rem] rounded-full bg-[#4F46E5]/18 blur-[140px] dark:bg-[#6366F1]/22"
      />

      {/* Macro Organic Growth & Spore Time-Lapse Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Cinematic Macro Vignette Framing */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(219,228,255,0.62)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_38%,rgba(3,5,14,0.8)_100%)]" />
    </div>
  );
}
