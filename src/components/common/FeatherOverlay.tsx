import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Subtle Higgsfield-inspired feathered light-drift & soft-edge vignette overlay
 * for cinematic hero videos. Respects prefers-reduced-motion.
 */
export function FeatherOverlay() {
  const reduced = useReducedMotion();

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Soft feathered edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 35%, rgba(7, 11, 25, 0.55) 75%, rgba(7, 11, 25, 0.92) 100%)',
        }}
      />

      {/* Organic feathered light plumes */}
      {!reduced && (
        <>
          <motion.div
            animate={{
              x: ['-6%', '8%', '-6%'],
              y: ['-4%', '6%', '-4%'],
              scale: [1, 1.12, 1],
              opacity: [0.22, 0.36, 0.22],
            }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-sky-500/20 blur-[110px]"
          />
          <motion.div
            animate={{
              x: ['6%', '-8%', '6%'],
              y: ['5%', '-5%', '5%'],
              scale: [1.08, 0.96, 1.08],
              opacity: [0.18, 0.32, 0.18],
            }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-24 -right-24 h-[460px] w-[460px] rounded-full bg-purple-500/20 blur-[120px]"
          />
        </>
      )}
    </div>
  );
}
