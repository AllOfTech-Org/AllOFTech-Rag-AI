import { motion } from 'framer-motion';

export function BackgroundOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[1]" aria-hidden="true">

      {/* Deep primary orb — top-left */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '900px', height: '900px',
          top: '-350px', left: '-250px',
          background: 'radial-gradient(circle at 40% 40%, rgba(99,102,241,0.18) 0%, rgba(139,92,246,0.10) 35%, transparent 65%)',
          filter: 'blur(60px)',
        }}
        animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.04, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Cyan accent — top-right */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '600px', height: '600px',
          top: '-120px', right: '-180px',
          background: 'radial-gradient(circle at 55% 35%, rgba(34,211,238,0.14) 0%, rgba(6,182,212,0.07) 40%, transparent 65%)',
          filter: 'blur(50px)',
        }}
        animate={{ x: [0, -30, 0], y: [0, 40, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      {/* Violet bottom-center */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '700px', height: '700px',
          bottom: '-200px',
          left: '50%', transform: 'translateX(-50%)',
          background: 'radial-gradient(circle, rgba(167,139,250,0.12) 0%, rgba(139,92,246,0.06) 45%, transparent 68%)',
          filter: 'blur(55px)',
        }}
        animate={{ y: [0, -35, 0], scale: [1, 1.07, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
      />

      {/* Indigo mid-right */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '400px', height: '400px',
          top: '40%', right: '-100px',
          background: 'radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut', delay: 7 }}
      />

      {/* Small hot-pink accent — bottom-left */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '280px', height: '280px',
          bottom: '15%', left: '-60px',
          background: 'radial-gradient(circle, rgba(168,85,247,0.10) 0%, transparent 70%)',
          filter: 'blur(35px)',
        }}
        animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 9 }}
      />

      {/* Subtle tech grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99,102,241,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.035) 1px, transparent 1px)
          `,
          backgroundSize: '72px 72px',
        }}
      />

      {/* Vignette edges */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(2,6,23,0.7) 100%)',
        }}
      />
    </div>
  );
}
