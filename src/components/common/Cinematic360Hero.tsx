import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SafeImage } from './SafeImage';

export type Hero360Variant = 'edtech' | 'rnd' | 'it' | 'projects' | 'stackenzo';
export type HeroLayout = 'watermark' | 'centered' | 'right-card' | 'split';

interface Cinematic360HeroProps {
  variant: Hero360Variant;
  layout?: HeroLayout;
  badge: string;
  badgeClass?: string;
  title: string;
  description?: string;
  posterSrc: string;
  backdropImages?: string[];
  overlayClassName?: string;
  topAction?: ReactNode;
  rightSlot?: ReactNode;
  bottomSlot?: ReactNode;
}

const VARIANT_GALLERY: Record<Hero360Variant, string[]> = {
  edtech: ['/images/edtech/robotics-bootcamp.webp', '/images/edtech/coding-workshop.webp', '/images/edtech/digital-learning.webp'],
  rnd: ['/images/rnd/rnd-solutions.webp', '/images/rnd/ai-research.webp'],
  it: ['/images/services/saas-engineering.webp', '/images/services/software-engineering.webp', '/images/services/corporate-workspace.webp'],
  projects: ['/images/services/corporate-workspace.webp', '/images/projects/skillengine.webp', '/images/rnd/rnd-solutions.webp'],
  stackenzo: ['/images/about/innovation-studio.webp', '/images/hero/hero-main.webp'],
};

const DEFAULT_OVERLAYS: Record<HeroLayout, string> = {
  watermark: 'bg-gradient-to-r from-[#070B19]/92 via-[#070B19]/70 to-[#070B19]/35',
  centered: 'bg-gradient-to-b from-[#070B19]/80 via-[#070B19]/65 to-[#070B19]/92',
  'right-card': 'bg-gradient-to-l from-[#070B19]/92 via-[#070B19]/70 to-[#070B19]/35',
  split: 'bg-gradient-to-r from-[#070B19]/90 via-[#070B19]/70 to-[#070B19]/50',
};

export function Cinematic360Hero({
  variant,
  layout = 'watermark',
  badge,
  badgeClass = 'border-white/25 bg-white/10 text-white',
  title,
  description,
  posterSrc,
  backdropImages,
  overlayClassName,
  topAction,
  rightSlot,
  bottomSlot,
}: Cinematic360HeroProps) {
  const reducedMotion = useReducedMotion();
  const images =
    backdropImages && backdropImages.length > 0
      ? backdropImages
      : [posterSrc, ...VARIANT_GALLERY[variant].filter((src) => src !== posterSrc)];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion || images.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [images.length, reducedMotion]);

  const currentSrc = images[activeIndex] ?? posterSrc;

  return (
    <section className="relative min-h-[100svh] lg:h-screen flex items-center pt-24 pb-12 lg:pt-20 lg:pb-8 overflow-hidden bg-[#070B19] text-white">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSrc}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <SafeImage
            src={currentSrc}
            alt={title}
            loading="eager"
            containerClassName="h-full w-full"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className={`absolute inset-0 ${overlayClassName ?? DEFAULT_OVERLAYS[layout]}`}
          />
        </motion.div>
      </AnimatePresence>

      {layout === 'centered' ? (
        <div className="relative z-10 mx-auto max-w-5xl w-full px-4 sm:px-6 lg:px-8 text-center">
          {topAction && <div className="mb-5 flex justify-center">{topAction}</div>}
          <span
            className={`inline-block rounded-full border px-4 py-1 text-xs font-mono uppercase tracking-[0.2em] mb-5 ${badgeClass}`}
          >
            {badge}
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.06]">
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-base sm:text-xl text-slate-200 leading-relaxed max-w-3xl mx-auto text-center">
              {description}
            </p>
          )}
          {bottomSlot && <div className="mt-8">{bottomSlot}</div>}
        </div>
      ) : (
        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className={`lg:col-span-7 ${layout === 'right-card' ? 'lg:order-2' : ''}`}>
            {topAction && <div className="mb-4">{topAction}</div>}
            <div className="rounded-3xl bg-white/10 backdrop-blur-2xl backdrop-saturate-150 border border-white/20 p-7 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.25)]">
              <span
                className={`inline-block rounded-full border px-4 py-1 text-xs font-mono uppercase tracking-[0.2em] mb-4 ${badgeClass}`}
              >
                {badge}
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
                {title}
              </h1>
              {description && (
                <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                  {description}
                </p>
              )}
              {bottomSlot && <div className="mt-6">{bottomSlot}</div>}
            </div>
          </div>

          <div
            className={`lg:col-span-5 ${layout === 'right-card' ? 'lg:order-1' : ''} ${
              layout === 'watermark' ? 'hidden lg:flex items-center justify-center pointer-events-none select-none' : ''
            }`}
          >
            {rightSlot ?? (
              <img
                src="/images/logo-icon.png"
                alt=""
                aria-hidden="true"
                className="w-72 xl:w-88 h-auto opacity-15 drop-shadow-[0_0_60px_rgba(232,69,10,0.28)]"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
