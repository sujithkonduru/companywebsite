import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  ExternalLink,
  Globe,
  MapPin,
  Mic,
  MousePointer2,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SafeImage } from '../common/SafeImage';

const SEARCH_QUERY = 'stackenzo';

const AMBIENT_NODES = [
  { left: '12%', top: '24%', size: 4, delay: 0, duration: 7, color: 'bg-[#E8450A]' },
  { left: '22%', top: '72%', size: 3, delay: 1.2, duration: 8.5, color: 'bg-[#C8963E]' },
  { left: '35%', top: '18%', size: 3, delay: 2.4, duration: 9, color: 'bg-sky-400' },
  { left: '68%', top: '20%', size: 4, delay: 0.8, duration: 7.5, color: 'bg-[#C8963E]' },
  { left: '82%', top: '34%', size: 3, delay: 1.8, duration: 8, color: 'bg-[#E8450A]' },
  { left: '88%', top: '68%', size: 4, delay: 0.5, duration: 9.5, color: 'bg-purple-400' },
  { left: '16%', top: '52%', size: 3, delay: 3.1, duration: 8.2, color: 'bg-sky-400' },
  { left: '76%', top: '78%', size: 3, delay: 2.0, duration: 7.8, color: 'bg-[#E8450A]' },
];

type SequenceStage = 'opening' | 'focusing' | 'typing' | 'clicking' | 'results';

export function AboutLaptopHero() {
  const reducedMotion = useReducedMotion();
  const [runId, setRunId] = useState(0);
  const [stage, setStage] = useState<SequenceStage>(() =>
    reducedMotion ? 'results' : 'opening'
  );
  const [typedLength, setTypedLength] = useState(() =>
    reducedMotion ? SEARCH_QUERY.length : 0
  );

  useEffect(() => {
    if (reducedMotion) return;

    let typeInterval: number | undefined;
    let clickTimer: number | undefined;
    let resultsTimer: number | undefined;

    // 1. Lid opens (0 -> 700ms) -> Cursor glides to search input ('focusing')
    const focusTimer = window.setTimeout(() => {
      setStage('focusing');
    }, 700);

    // 2. Typing starts (1150ms)
    const typeStartTimer = window.setTimeout(() => {
      setStage('typing');
      let count = 0;
      typeInterval = window.setInterval(() => {
        count += 1;
        setTypedLength(count);
        if (count >= SEARCH_QUERY.length) {
          if (typeInterval !== undefined) window.clearInterval(typeInterval);
          // 3. Cursor moves to Search button & clicks
          clickTimer = window.setTimeout(() => {
            setStage('clicking');
            resultsTimer = window.setTimeout(() => {
              setStage('results');
            }, 340);
          }, 220);
        }
      }, 95);
    }, 1150);

    return () => {
      window.clearTimeout(focusTimer);
      window.clearTimeout(typeStartTimer);
      if (typeInterval !== undefined) window.clearInterval(typeInterval);
      if (clickTimer !== undefined) window.clearTimeout(clickTimer);
      if (resultsTimer !== undefined) window.clearTimeout(resultsTimer);
    };
  }, [runId, reducedMotion]);

  const handleReplay = () => {
    setStage('opening');
    setTypedLength(0);
    setRunId((prev) => prev + 1);
  };

  const effectiveStage = reducedMotion ? 'results' : stage;
  const effectiveTypedLength = reducedMotion ? SEARCH_QUERY.length : typedLength;
  const typedText = SEARCH_QUERY.slice(0, effectiveTypedLength);
  const showResults = effectiveStage === 'results';

  // Animated cursor target position inside the browser viewport
  const cursorPos =
    effectiveStage === 'opening'
      ? { x: '78%', y: '72%', opacity: 0 }
      : effectiveStage === 'focusing' || effectiveStage === 'typing'
        ? { x: '50%', y: '44%', opacity: 1 }
        : effectiveStage === 'clicking'
          ? { x: '66%', y: '44%', opacity: 1 }
          : { x: '84%', y: '82%', opacity: 0 };

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center pt-24 pb-14 overflow-hidden bg-[#060913] text-white">
      {/* Real Studio Photographic Backdrop with Slow Ken Burns Motion */}
      <motion.div
        aria-hidden="true"
        animate={reducedMotion ? undefined : { scale: [1.04, 1.1, 1.04] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <SafeImage
          src="/images/about/innovation-studio.webp"
          alt=""
          loading="eager"
          containerClassName="h-full w-full"
          className="h-full w-full object-cover opacity-28 blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060913]/88 via-[#060913]/72 to-[#060913]" />
      </motion.div>

      {/* Subtle Masked Tech Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      {/* Sweeping Diagonal Spotlight Beam */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-45%', '120%'] }}
          transition={{ duration: 9, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-20 left-0 z-0 h-[140%] w-64 -rotate-12 bg-gradient-to-r from-transparent via-[#E8450A]/12 to-transparent blur-2xl"
        />
      )}

      {/* Drifting Brand Aura Orbs Highlighting the Laptop */}
      <motion.div
        aria-hidden="true"
        animate={
          reducedMotion
            ? undefined
            : { x: [-30, 30, -30], y: [-15, 20, -15], scale: [1, 1.12, 1] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-96 w-[44rem] rounded-full bg-[#E8450A]/22 blur-[145px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          reducedMotion
            ? undefined
            : { x: [25, -25, 25], y: [10, -18, 10], scale: [1.05, 0.95, 1.05] }
        }
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 h-52 w-[48rem] rounded-full bg-[#C8963E]/18 blur-[120px]"
      />

      {/* Floating Ambient Spark Nodes */}
      {!reducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          {AMBIENT_NODES.map((node, i) => (
            <motion.span
              key={i}
              style={{ left: node.left, top: node.top, width: node.size, height: node.size }}
              animate={{
                y: [0, -28, 0],
                opacity: [0.15, 0.75, 0.15],
                scale: [1, 1.4, 1],
              }}
              transition={{
                duration: node.duration,
                delay: node.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`absolute rounded-full ${node.color} shadow-[0_0_10px_currentColor]`}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-5xl w-full px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Top Pill + Replay Control */}
        <div className="mb-5 flex items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E8450A]/45 bg-[#E8450A]/15 backdrop-blur-md px-4 py-1 text-xs font-mono uppercase tracking-[0.2em] text-[#FDF0E6]">
            <Sparkles className="h-3.5 w-3.5 text-[#C8963E]" />
            About Stackenzo
          </span>
          {!reducedMotion && (
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Replay laptop search animation"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 hover:bg-white/15 backdrop-blur-md px-3 py-1 text-[11px] font-mono text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Replay
            </button>
          )}
        </div>

        {/* Realistic 3D Laptop Assembly */}
        <div className="w-full max-w-4xl" style={{ perspective: '1600px' }}>
          {/* Laptop Lid / Display */}
          <motion.div
            key={`lid-${runId}`}
            initial={reducedMotion ? false : { rotateX: -78, opacity: 0.35, scale: 0.93 }}
            animate={{ rotateX: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'bottom center', transformStyle: 'preserve-3d' }}
            className="relative mx-auto rounded-t-[20px] sm:rounded-t-[26px] bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 p-[7px] sm:p-[11px] pb-[10px] sm:pb-[14px] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.2)]"
          >
            {/* Inner Black Glass Bezel */}
            <div className="relative rounded-t-[13px] sm:rounded-t-[16px] bg-[#0B0F1A] p-1.5 sm:p-2 overflow-hidden">
              {/* Webcam & Active Green Indicator LED */}
              <div className="flex items-center justify-center gap-1.5 pb-1.5">
                <span className="h-2 w-2 rounded-full bg-slate-700 ring-1 ring-slate-600 flex items-center justify-center">
                  <span className="h-1 w-1 rounded-full bg-sky-400/50" />
                </span>
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${
                    effectiveStage === 'opening' ? 'bg-slate-700' : 'bg-emerald-400 shadow-[0_0_6px_#34d399]'
                  }`}
                />
              </div>

              {/* Screen Surface */}
              <div className="relative bg-white dark:bg-[#11172A] text-slate-900 dark:text-slate-100 rounded-[8px] sm:rounded-[10px] overflow-hidden border border-slate-200/80 dark:border-slate-800">
                {/* Diagonal Glass Reflection Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.09]"
                />

                {/* Animated Mouse Pointer Inside Screen */}
                {!reducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    animate={{
                      left: cursorPos.x,
                      top: cursorPos.y,
                      opacity: cursorPos.opacity,
                      scale: effectiveStage === 'clicking' ? 0.85 : 1,
                    }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute z-40 -translate-x-1 -translate-y-1"
                  >
                    <MousePointer2 className="h-5 w-5 text-slate-900 dark:text-white fill-white dark:fill-slate-900 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]" />
                    {effectiveStage === 'clicking' && (
                      <span className="absolute -inset-2 rounded-full border-2 border-[#E8450A] animate-ping" />
                    )}
                  </motion.div>
                )}

                {/* Browser Top Bar */}
                <div className="flex items-center justify-between gap-3 px-3 sm:px-4 py-2 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <div className="flex-1 max-w-sm mx-auto rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-0.5 text-[10px] sm:text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1.5 truncate">
                    <Globe className="h-3 w-3 text-slate-400 shrink-0" />
                    <span className="truncate">
                      {showResults
                        ? 'google.com/search?q=stackenzo'
                        : 'google.com'}
                    </span>
                  </div>
                  <div className="w-10 hidden sm:block" />
                </div>

                {/* Browser Content: Search Home -> Rich Google SERP with Picturisation */}
                <div className="px-4 sm:px-7 py-5 sm:py-6 min-h-[295px] sm:min-h-[330px] flex flex-col justify-center">
                  {/* Google Header + Search Input */}
                  <motion.div
                    layout
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className={`w-full ${
                      showResults
                        ? 'flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 pb-4 border-b border-slate-200/80 dark:border-slate-800'
                        : 'flex flex-col items-center'
                    }`}
                  >
                    {/* Google Wordmark */}
                    <div
                      className={`font-display font-bold tracking-tight select-none shrink-0 ${
                        showResults ? 'text-xl sm:text-2xl' : 'text-3xl sm:text-4xl mb-4'
                      }`}
                    >
                      <span className="text-[#4285F4]">G</span>
                      <span className="text-[#EA4335]">o</span>
                      <span className="text-[#FBBC05]">o</span>
                      <span className="text-[#4285F4]">g</span>
                      <span className="text-[#34A853]">l</span>
                      <span className="text-[#EA4335]">e</span>
                    </div>

                    {/* Search Bar */}
                    <div
                      className={`w-full rounded-full bg-white dark:bg-slate-800/95 border transition-all px-4 py-2 flex items-center gap-2.5 ${
                        effectiveStage === 'typing' || effectiveStage === 'focusing'
                          ? 'border-[#4285F4] ring-2 ring-[#4285F4]/20 shadow-md'
                          : 'border-slate-300 dark:border-slate-700 shadow-sm'
                      } ${showResults ? 'max-w-xl' : 'max-w-lg'}`}
                    >
                      <Search className="h-4 w-4 text-slate-400 shrink-0" />
                      <div className="flex-1 text-sm sm:text-base font-medium text-slate-900 dark:text-white min-h-[1.35rem] flex items-center">
                        <span>{typedText}</span>
                        {!showResults && (
                          <span
                            aria-hidden="true"
                            className="ml-0.5 inline-block h-4 w-0.5 bg-[#4285F4] animate-pulse"
                          />
                        )}
                      </div>
                      <Mic className="h-4 w-4 text-[#4285F4] shrink-0 hidden sm:block" />
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-mono transition-all ${
                          effectiveStage === 'clicking' || showResults
                            ? 'bg-[#E8450A] text-white scale-95'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        Search
                      </span>
                    </div>
                  </motion.div>

                  {/* Real Google SERP + Knowledge Panel Picturisation */}
                  <AnimatePresence>
                    {showResults && (
                      <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-start text-left"
                      >
                        {/* Left Column: Organic Search Result + Sitelinks */}
                        <div className="md:col-span-7 space-y-3">
                          <div className="text-[10px] font-mono text-slate-400">
                            About 1,42,000 results (0.31 seconds)
                          </div>

                          <div className="rounded-xl bg-slate-50/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 p-3.5 sm:p-4">
                            <div className="flex items-center gap-2.5 mb-1.5">
                              <img
                                src="/images/logo-icon.png"
                                alt="Stackenzo icon"
                                className="h-6 w-6 rounded-full bg-slate-900 p-0.5 object-contain border border-slate-200 dark:border-slate-700"
                              />
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-none">
                                  Stackenzo Private Limited
                                </div>
                                <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate mt-0.5">
                                  https://www.stackenzo.com › about
                                </div>
                              </div>
                            </div>

                            <div className="text-sm sm:text-base font-bold text-[#1A0DAB] dark:text-sky-400 flex items-center gap-1.5">
                              <span>Stackenzo — Bridging Industry, Education &amp; Innovation</span>
                              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                            </div>
                            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                              Technology ecosystem uniting <strong>EdTech</strong> (Robotics Labs &amp; SkillEngine),{' '}
                              <strong>Applied R&amp;D</strong> (EyeVision &amp; AI), and <strong>IT Services</strong>.
                            </p>

                            {/* Google Sitelink Chips */}
                            <div className="mt-3 grid grid-cols-2 gap-2">
                              {[
                                { label: 'EdTech & Labs', to: '/edtech' },
                                { label: 'R&D Innovation', to: '/rnd' },
                                { label: 'IT Services', to: '/services' },
                                { label: 'Our Team', to: '/team' },
                              ].map((sitelink) => (
                                <Link
                                  key={sitelink.label}
                                  to={sitelink.to}
                                  className="rounded-lg bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-[11px] font-medium text-[#1A0DAB] dark:text-sky-300 hover:border-[#E8450A] transition-colors flex items-center justify-between"
                                >
                                  <span>{sitelink.label}</span>
                                  <ArrowRight className="h-3 w-3 opacity-60" />
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Right Column: Google Knowledge Panel with Real Photo Picturisation */}
                        <div className="md:col-span-5 rounded-xl bg-slate-50/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
                          {/* Photo Collage Strip */}
                          <div className="grid grid-cols-3 gap-0.5 h-20 bg-slate-900">
                            <SafeImage
                              src="/images/about/innovation-studio.webp"
                              alt="Stackenzo Innovation Studio"
                              containerClassName="h-full w-full"
                              className="h-full w-full object-cover"
                            />
                            <SafeImage
                              src="/images/edtech/robotics-bootcamp.webp"
                              alt="Stackenzo Robotics Bootcamp"
                              containerClassName="h-full w-full"
                              className="h-full w-full object-cover"
                            />
                            <SafeImage
                              src="/images/rnd/rnd-solutions.webp"
                              alt="Stackenzo R&D Lab"
                              containerClassName="h-full w-full"
                              className="h-full w-full object-cover"
                            />
                          </div>

                          <div className="p-3 space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-slate-900 dark:text-white">
                                STACKENZO
                              </span>
                              <span className="rounded-full bg-[#E8450A]/15 px-2 py-0.5 text-[9px] font-mono text-[#E8450A]">
                                Verified
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                              <Building2 className="h-3 w-3 text-[#C8963E] shrink-0" />
                              <span>EdTech &bull; R&amp;D &bull; IT Services</span>
                            </div>
                            <div className="flex items-start gap-1.5 text-[10px] text-slate-500 dark:text-slate-400">
                              <MapPin className="h-3 w-3 text-[#E8450A] mt-0.5 shrink-0" />
                              <span>5th Line, Harinathpuram, Nellore, AP 524003</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Realistic Machined Aluminum Hinge & Keyboard Base Lip */}
          <div className="relative mx-auto w-[106%] -ml-[3%]">
            {/* Hinge Shadow */}
            <div className="h-1.5 mx-6 bg-slate-950/90 border-x border-slate-800" />
            {/* Base Deck */}
            <div className="h-4 sm:h-5 rounded-b-2xl bg-gradient-to-b from-slate-500 via-slate-700 to-slate-900 border-t border-slate-400/50 shadow-[0_18px_36px_rgba(0,0,0,0.85)] flex items-start justify-center">
              {/* Thumb Notch Recess */}
              <div className="h-1.5 w-20 sm:w-28 rounded-b-lg bg-slate-800/90 border-x border-b border-slate-600/60" />
            </div>
          </div>
        </div>

        {/* Bottom Hero Details Revealed After Search Completes */}
        <AnimatePresence>
          {showResults && (
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 text-center max-w-3xl"
            >
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
                Bridging Industry, Education &amp; Innovation.
              </h1>
              <p className="mt-3.5 text-sm sm:text-base text-slate-300 leading-relaxed text-center">
                Stackenzo unites hands-on STEM education, applied research, and full-stack software engineering in one interconnected ecosystem.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#E8450A] to-[#C8963E] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(232,69,10,0.35)] hover:brightness-110 transition-all"
                >
                  <span>Explore Structure &amp; Methodology</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/team"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>Meet Our Team</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
