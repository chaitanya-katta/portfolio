import { motion } from 'framer-motion';

/**
 * Animated, AI-inspired background: drifting gradient blobs, a subtle grid,
 * and floating particle nodes connected by faint lines.
 */
export default function AnimatedBackground() {
  const nodes = [
    { left: '12%', top: '20%', delay: 0, size: 6 },
    { left: '78%', top: '16%', delay: 1.2, size: 4 },
    { left: '25%', top: '68%', delay: 2.1, size: 5 },
    { left: '88%', top: '62%', delay: 0.6, size: 4 },
    { left: '52%', top: '34%', delay: 1.8, size: 3 },
    { left: '64%', top: '80%', delay: 2.6, size: 5 },
    { left: '40%', top: '88%', delay: 0.9, size: 3 },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Grid */}
      <div className="absolute inset-0 bg-grid-dark bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      {/* Blob 1 - blue */}
      <motion.div
        className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-brand-blue/20 blur-[120px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Blob 2 - purple */}
      <motion.div
        className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-brand-purple/20 blur-[130px]"
        animate={{ x: [0, -50, 0], y: [0, 60, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Blob 3 - cyan */}
      <motion.div
        className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-brand-cyan/10 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating nodes */}
      {nodes.map((n, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-gradient-to-r from-brand-blue to-brand-purple shadow-glow"
          style={{
            left: n.left,
            top: n.top,
            width: n.size,
            height: n.size,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.4, 1, 0.4] }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: n.delay,
          }}
        />
      ))}

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-900" />
    </div>
  );
}
