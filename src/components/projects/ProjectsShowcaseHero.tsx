import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Layers, Sparkles, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SafeImage } from '../common/SafeImage';
import { Tilt3DCard } from '../common/Tilt3DCard';

interface FlagshipProject {
  name: string;
  department: 'EdTech' | 'R&D' | 'IT Services';
  tag: string;
  summary: string;
  image: string;
  stack: string[];
  accent: string;
  glow: string;
}

const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    name: 'SkillEngine',
    department: 'R&D',
    tag: 'R&D · EdTech AI',
    summary: 'AI-powered skill evaluation and career-readiness intelligence platform.',
    image: '/images/projects/skillengine.webp',
    stack: ['AI Assessment', 'React', 'Analytics'],
    accent: 'from-[#E8450A] to-[#C8963E]',
    glow: 'rgba(232, 69, 10, 0.28)',
  },
  {
    name: 'EyeVision',
    department: 'R&D',
    tag: 'R&D · Vision AI',
    summary: 'Real-time computer vision & edge detection pipeline for industrial inspection.',
    image: '/images/rnd/ai-research.webp',
    stack: ['Computer Vision', 'PyTorch', 'Edge AI'],
    accent: 'from-purple-500 to-fuchsia-500',
    glow: 'rgba(139, 92, 246, 0.28)',
  },
  {
    name: 'IRCSAttendance App',
    department: 'IT Services',
    tag: 'IT · Workforce',
    summary: 'Cross-platform mobile & web attendance system with automated shift reporting.',
    image: '/images/projects/ircsch.webp',
    stack: ['React Native', 'Node.js', 'PostgreSQL'],
    accent: 'from-sky-500 to-teal-400',
    glow: 'rgba(14, 165, 233, 0.28)',
  },
  {
    name: 'Car24Travels',
    department: 'IT Services',
    tag: 'IT · Mobility',
    summary: 'Unified vehicle booking, fleet dispatch, and trip scheduling platform.',
    image: '/images/projects/car24.webp',
    stack: ['React', 'TypeScript', 'Cloud APIs'],
    accent: 'from-amber-500 to-[#E8450A]',
    glow: 'rgba(200, 150, 62, 0.28)',
  },
];

const HERO_SPARKS = [
  { left: '10%', top: '28%', delay: 0, duration: 7.5 },
  { left: '28%', top: '76%', delay: 1.4, duration: 8.5 },
  { left: '54%', top: '18%', delay: 0.7, duration: 9 },
  { left: '78%', top: '24%', delay: 2.1, duration: 7.8 },
  { left: '90%', top: '70%', delay: 1.1, duration: 8.2 },
];

interface ProjectsShowcaseHeroProps {
  onSelectDepartment: (dept: string) => void;
}

export function ProjectsShowcaseHero({ onSelectDepartment }: ProjectsShowcaseHeroProps) {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FLAGSHIP_PROJECTS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [reducedMotion, isPaused]);

  const active = FLAGSHIP_PROJECTS[activeIndex];

  const scrollToGrid = (dept?: string) => {
    if (dept) onSelectDepartment(dept);
    document.getElementById('projects-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[100svh] flex items-center pt-24 pb-14 overflow-hidden bg-[#060913] text-white">
      {/* Animated Cycling Backdrop */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.image}
          initial={reducedMotion ? false : { opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.02 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <SafeImage
            src={active.image}
            alt={active.name}
            loading="eager"
            containerClassName="h-full w-full"
            className="h-full w-full object-cover opacity-30 blur-[2px]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#060913]/95 via-[#060913]/80 to-[#060913]/65"
          />
        </motion.div>
      </AnimatePresence>

      {/* Masked Perspective Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '52px 52px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 60% 45%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 60% 45%, black 35%, transparent 100%)',
        }}
      />

      {/* Sweeping Aurora & Rim Glows */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-40%', '120%'] }}
          transition={{ duration: 10, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 left-0 z-0 h-[140%] w-72 -rotate-12 bg-gradient-to-r from-transparent via-[#E8450A]/14 to-transparent blur-2xl"
        />
      )}
      <motion.div
        aria-hidden="true"
        animate={reducedMotion ? undefined : { scale: [1, 1.14, 1], opacity: [0.2, 0.32, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/4 right-1/4 h-80 w-80 rounded-full bg-[#E8450A]/25 blur-[140px]"
      />
      <motion.div
        aria-hidden="true"
        animate={reducedMotion ? undefined : { scale: [1.1, 0.96, 1.1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-10 left-1/4 h-72 w-72 rounded-full bg-[#C8963E]/20 blur-[130px]"
      />

      {/* Floating Sparks */}
      {!reducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          {HERO_SPARKS.map((spark, idx) => (
            <motion.span
              key={idx}
              style={{ left: spark.left, top: spark.top }}
              animate={{ y: [0, -26, 0], opacity: [0.2, 0.8, 0.2] }}
              transition={{
                duration: spark.duration,
                delay: spark.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute h-1 w-1 rounded-full bg-[#C8963E] shadow-[0_0_8px_#C8963E]"
            />
          ))}
        </div>
      )}

      {/* Main Split Content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Glassmorphism Editorial Card */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl bg-white/8 backdrop-blur-2xl border border-white/15 p-7 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8450A]/50 bg-[#E8450A]/20 px-4 py-1 text-xs font-mono uppercase tracking-[0.2em] text-[#FDF0E6] mb-5">
              <Sparkles className="h-3.5 w-3.5 text-[#C8963E]" />
              Our Work &amp; Case Studies
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Solutions Built for{' '}
              <span className="gradient-text">Real-World Impact.</span>
            </h1>

            <p className="mt-5 text-sm sm:text-lg text-slate-200 leading-relaxed">
              Explore Stackenzo’s delivered platforms, AI prototypes, and turnkey robotics ecosystems engineered across EdTech, R&amp;D, and IT Services.
            </p>

            {/* Quick Capability Strip */}
            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {[
                { icon: Layers, label: '3 Wings', sub: 'Unified Delivery' },
                { icon: Zap, label: 'Full-Stack', sub: 'Web · Mobile · AI' },
                { icon: Sparkles, label: 'Production', sub: 'Validated Scale' },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-white/6 border border-white/10 p-3"
                  >
                    <Icon className="h-4 w-4 text-[#C8963E] mb-1.5" />
                    <div className="text-xs sm:text-sm font-bold text-white">{stat.label}</div>
                    <div className="text-[10px] font-mono text-slate-400">{stat.sub}</div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollToGrid('All')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#E8450A] to-[#C8963E] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(232,69,10,0.35)] hover:brightness-110 transition-all cursor-pointer"
              >
                <span>Explore All Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToGrid(active.department)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                <span>View {active.department}</span>
                <ArrowDownRight className="h-4 w-4 text-[#C8963E]" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Interactive 3D Floating Spotlight Stage */}
        <div
          className="lg:col-span-6 space-y-4"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <Tilt3DCard glowColor={active.glow} maxTilt={8} className="rounded-3xl">
            <div className="relative rounded-3xl bg-slate-900/85 backdrop-blur-2xl border border-white/20 overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75)]">
              {/* Top Gradient Accent */}
              <div
                aria-hidden="true"
                className={`h-1 w-full bg-gradient-to-r ${active.accent}`}
              />

              {/* Spotlight Image with HUD Reticle */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.name}
                    initial={reducedMotion ? false : { opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full"
                  >
                    <SafeImage
                      src={active.image}
                      alt={active.name}
                      containerClassName="h-full w-full"
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"
                />

                {/* Animated Scanline / Shimmer */}
                {!reducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ y: ['-100%', '220%'] }}
                    transition={{ duration: 3.6, repeat: Infinity, repeatDelay: 1.5, ease: 'linear' }}
                    className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[#E8450A]/20 to-transparent"
                  />
                )}

                {/* HUD Top Overlay */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-mono text-[#FDF0E6]">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    {active.tag}
                  </span>
                  <span className="rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] font-mono text-slate-300">
                    0{activeIndex + 1} / 0{FLAGSHIP_PROJECTS.length}
                  </span>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-4 left-5 right-5">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">{active.name}</h2>
                  <p className="mt-1 text-xs sm:text-sm text-slate-200 line-clamp-2">
                    {active.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {active.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/12 backdrop-blur-md border border-white/15 px-2.5 py-0.5 text-[10px] font-mono text-slate-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Tilt3DCard>

          {/* Interactive 4-Project Selector Dock */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {FLAGSHIP_PROJECTS.map((proj, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={proj.name}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative overflow-hidden rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white/15 border-[#E8450A]/70 shadow-lg shadow-[#E8450A]/15'
                      : 'bg-white/6 border-white/12 hover:bg-white/12'
                  }`}
                >
                  <div className="text-[9px] font-mono uppercase tracking-wider text-[#C8963E] truncate">
                    {proj.tag}
                  </div>
                  <div className="mt-0.5 text-xs sm:text-sm font-bold text-white truncate">
                    {proj.name}
                  </div>
                  {isSelected && !reducedMotion && !isPaused && (
                    <motion.div
                      key={`progress-${activeIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 4.2, ease: 'linear' }}
                      style={{ transformOrigin: 'left center' }}
                      className="absolute bottom-0 inset-x-0 h-0.5 bg-gradient-to-r from-[#E8450A] to-[#C8963E]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
