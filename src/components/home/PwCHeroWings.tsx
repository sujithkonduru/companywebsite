import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { AnimatedText } from '../common/AnimatedText';
import { FeatherOverlay } from '../common/FeatherOverlay';
import { SafeImage } from '../common/SafeImage';

interface WingChapter {
  id: string;
  number: string;
  wing: string;
  headline: string;
  summary: string;
  image: string;
  videoSrc: string;
  path: string;
  accentBar: string;
  pillColor: string;
}

const WING_CHAPTERS: WingChapter[] = [
  {
    id: 'edtech',
    number: '01',
    wing: 'EdTech Wing',
    headline: 'School Programs, College Workshops & Robotic Labs',
    summary:
      'Inspiring the next generation through hands-on robotics for schools, IoT/AI college bootcamps, internships, and turnkey Robotic Lab Setups.',
    image: '/images/edtech/digital-learning.webp',
    videoSrc: '/videos/edtech/edtech-learning.mp4',
    path: '/edtech',
    accentBar: 'bg-orange-500',
    pillColor: 'text-orange-300 border-orange-400/40 bg-orange-500/15',
  },
  {
    id: 'rnd',
    number: '02',
    wing: 'Research & Development Wing',
    headline: 'Applied AI & Computer Vision: SkillEngine & EyeVision',
    summary:
      'Turning experimental research into real-world products—from AI skill-gap intelligence to real-time computer vision perception.',
    image: '/images/rnd/ai-research.webp',
    videoSrc: '/videos/rnd/rnd-laboratory.mp4',
    path: '/rnd',
    accentBar: 'bg-purple-500',
    pillColor: 'text-purple-300 border-purple-400/40 bg-purple-500/15',
  },
  {
    id: 'it-services',
    number: '03',
    wing: 'IT Services Wing',
    headline: 'Custom Software, Healthcare & Mobility Platforms',
    summary:
      'Powering Narayana Medical Hospital, IRCS Cancer Hospital, and Car24Travels with reliable web, mobile, HMS, HRM, and cloud systems.',
    image: '/images/services/software-engineering.webp',
    videoSrc: '/videos/services/technology-network.mp4',
    path: '/services',
    accentBar: 'bg-blue-500',
    pillColor: 'text-blue-300 border-blue-400/40 bg-blue-500/15',
  },
];

const CHAPTER_DURATION_MS = 5500;

export function PwCHeroWings() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const reducedMotion = useReducedMotion();

  const current = WING_CHAPTERS[activeIndex];

  // Auto-advance chapters like a PwC editorial video reel
  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((idx) => (idx + 1) % WING_CHAPTERS.length);
    }, CHAPTER_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <section className="relative h-screen min-h-[100vh] flex flex-col justify-between pt-24 pb-8 overflow-hidden bg-[#070B19]">
      {/* Full-bleed 100vh 5-Second 3-Scene Hero Background Video */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {!videoFailed && !reducedMotion ? (
          <motion.video
            src="/videos/hero/hero-main.mp4"
            poster={current.image}
            autoPlay
            muted
            loop
            playsInline
            initial={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <SafeImage
            src={current.image}
            alt={current.wing}
            loading="eager"
            containerClassName="h-full w-full"
            className="h-full w-full object-cover"
          />
        )}

        {/* Higgsfield-inspired Feathered Vignette & Editorial Scrim */}
        <FeatherOverlay />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070B19]/75 via-[#070B19]/50 to-[#070B19]/92" />
      </div>

      {/* Top Spacer */}
      <div />

      {/* Center-Aligned Monumental Typing Headline + Active Wing Narrative */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs font-mono uppercase tracking-[0.2em] backdrop-blur-md mb-5 ${current.pillColor}`}
        >
          <span className={`h-2 w-2 rounded-full ${current.accentBar} animate-pulse`} />
          <span>{current.wing}</span>
        </span>

        <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.06]">
          <AnimatedText text="Building the Future with Technology, Education & Innovation" />
        </h1>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="mt-6 max-w-2xl mx-auto"
          >
            <p className="text-base sm:text-xl font-semibold text-sky-200">{current.headline}</p>
            <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">{current.summary}</p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to={current.path}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg hover:brightness-110 transition-all"
          >
            <span>Explore {current.wing}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/25 px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/20 transition-all"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>

      {/* PwC-style Bottom Wing Reel Bar (Play/Pause + 3 Wing Chapters) */}
      <div className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8">
        {/* <div className="rounded-2xl bg-slate-950/65 backdrop-blur-xl border border-white/15 p-3 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause wings video reel' : 'Play wings video reel'}
            className="flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 px-4 py-2.5 text-xs font-mono text-white transition-colors cursor-pointer shrink-0"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
          </button>

          <div className="grid grid-cols-3 gap-2.5 flex-1">
            {WING_CHAPTERS.map((chap, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => selectChapter(idx)}
                  className={`text-left rounded-xl px-3 py-2 transition-all cursor-pointer ${
                    isActive ? 'bg-white/15' : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-300 mb-1.5">
                    <span className="truncate font-semibold text-white">
                      {chap.number} · {chap.wing.replace(' Wing', '')}
                    </span>
                  </div>
                  <div className="h-1 w-full rounded-full bg-white/15 overflow-hidden">
                    <div
                      className={`h-full ${chap.accentBar} transition-all duration-75`}
                      style={{
                        width: isActive ? `${progress}%` : idx < activeIndex ? '100%' : '0%',
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div> */}
      </div>
    </section>
  );
}
