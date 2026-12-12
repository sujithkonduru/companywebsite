import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SafeImage } from '../common/SafeImage';

export interface StoryChapter {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  videoSrc?: string;
  ctaLabel: string;
  ctaPath: string;
  highlights: string[];
}

const CHAPTERS: StoryChapter[] = [
  {
    id: 'it-services',
    number: '01',
    eyebrow: 'IT Services · We Engineer',
    title: 'Custom software, web & mobile systems built to scale.',
    description:
      'We architect and deliver production-grade web applications, mobile platforms, and tailored software tailored to your exact operational workflows.',
    image: '/images/services/software-engineering.webp',
    videoSrc: '/videos/services/technology-network.mp4',
    ctaLabel: 'Explore IT Services',
    ctaPath: '/services',
    highlights: ['Custom Software', 'Web & Mobile Apps', 'UI/UX Systems'],
  },
  {
    id: 'enterprise-cloud',
    number: '02',
    eyebrow: 'Enterprise & Cloud · We Scale',
    title: 'Resilient cloud backends, APIs & workforce platforms.',
    description:
      'From multi-campus institutional portals to workforce systems like IRCSCH Attendance and Car24, we engineer reliable, secure infrastructure.',
    image: '/images/services/corporate-workspace.webp',
    videoSrc: '/videos/hero/hero-main.mp4',
    ctaLabel: 'View Enterprise Work',
    ctaPath: '/projects',
    highlights: ['Cloud Architecture', 'REST & GraphQL APIs', 'Enterprise Portals'],
  },
  {
    id: 'rnd-lab',
    number: '03',
    eyebrow: 'Research & Development · We Explore',
    title: 'Applied AI, computer vision & experimental prototypes.',
    description:
      'Inside Stackenzo R&D, we investigate emerging technologies, test hypotheses, and turn lab prototypes into practical industry solutions.',
    image: '/images/rnd/ai-research.webp',
    videoSrc: '/videos/rnd/rnd-laboratory.mp4',
    ctaLabel: 'Visit R&D Lab',
    ctaPath: '/rnd',
    highlights: ['Artificial Intelligence', 'Computer Vision', 'Applied Prototypes'],
  },
  {
    id: 'edtech',
    number: '04',
    eyebrow: 'EdTech · We Empower',
    title: 'SkillEngine & intelligent learning ecosystems.',
    description:
      'AI-powered assessments, skill-gap diagnostics, personalized learning roadmaps, and institutional analytics connecting education with industry.',
    image: '/images/edtech/digital-learning.webp',
    videoSrc: '/videos/edtech/edtech-learning.mp4',
    ctaLabel: 'Discover EdTech',
    ctaPath: '/edtech',
    highlights: ['SkillEngine AI', 'Coding Assessments', 'Campus Analytics'],
  },
  {
    id: 'approach',
    number: '05',
    eyebrow: 'End-to-End Delivery · Our Approach',
    title: 'Discover. Research. Engineer. Validate. Deliver.',
    description:
      'Every Stackenzo engagement follows a disciplined five-stage methodology that turns ambitious ideas into measurable real-world impact.',
    image: '/images/about/innovation-studio.webp',
    videoSrc: '/videos/hero/hero-main.mp4',
    ctaLabel: 'Start a Conversation',
    ctaPath: '/contact',
    highlights: ['01 Discover', '03 Engineer', '05 Deliver'],
  },
];

const CHAPTER_DURATION_MS = 6000;

export function ServiceStoryPlayer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();

  const activeChapter = CHAPTERS[activeIndex];

  useEffect(() => {
    if (!isPlaying || reducedMotion) return;
    const intervalMs = 50;
    const step = (intervalMs / CHAPTER_DURATION_MS) * 100;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setActiveIndex((idx) => (idx + 1) % CHAPTERS.length);
          return 0;
        }
        return prev + step;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, reducedMotion]);

  const selectChapter = (idx: number) => {
    setActiveIndex(idx);
    setProgress(0);
  };

  const handleRestart = () => {
    setActiveIndex(0);
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <div id="services-film" className="w-full">
      {/* Main Apple-style Cinematic Stage */}
      <div className="relative overflow-hidden rounded-[28px] bg-slate-900 border border-slate-200/80 shadow-[0_24px_80px_-20px_rgba(15,23,42,0.18)] aspect-[16/10] sm:aspect-[16/9] max-h-[640px] w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeChapter.id}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <SafeImage
              src={activeChapter.image}
              alt={activeChapter.title}
              loading="eager"
              containerClassName="h-full w-full"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Cinematic Gradient Scrim for Crisp Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/20 pointer-events-none" />

        {/* Top Bar: Live Chapter Indicator + Controls */}
        <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 flex items-center justify-between gap-4 z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md px-3.5 py-1.5 text-xs font-mono text-slate-900 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#F97316] animate-pulse" />
            <span>
              CHAPTER {activeChapter.number} / 0{CHAPTERS.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause services walkthrough' : 'Play services walkthrough'}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-900 backdrop-blur-md hover:bg-white transition-colors shadow-sm cursor-pointer"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart services walkthrough"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-900 backdrop-blur-md hover:bg-white transition-colors shadow-sm cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Bottom Narrative Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-10 z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeChapter.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl"
            >
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#FB923C] mb-2">
                {activeChapter.eyebrow}
              </div>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight leading-tight">
                {activeChapter.title}
              </h2>
              <p className="mt-2.5 text-xs sm:text-base text-slate-200 leading-relaxed max-w-2xl hidden sm:block">
                {activeChapter.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {activeChapter.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/15 border border-white/20 backdrop-blur-md px-3 py-1 text-[11px] font-mono text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  to={activeChapter.ctaPath}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F97316] hover:bg-[#EA580C] px-4 py-2 text-xs sm:text-sm font-medium text-white transition-colors"
                >
                  <span>{activeChapter.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Apple-style Chapter Scrubber Strip */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {CHAPTERS.map((chap, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={chap.id}
              type="button"
              onClick={() => selectChapter(idx)}
              className={`group text-left rounded-2xl p-3.5 border transition-all cursor-pointer ${
                isActive
                  ? 'bg-white border-orange-300 shadow-sm'
                  : 'bg-[#F5F5F7] border-transparent hover:bg-white hover:border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                <span className={isActive ? 'text-[#EA580C] font-semibold' : 'text-slate-400'}>
                  {chap.number}
                </span>
                <span className="text-slate-400 truncate max-w-[110px]">
                  {chap.eyebrow.split('·')[0].trim()}
                </span>
              </div>
              <div className="h-1 w-full rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-[#F97316] transition-all duration-75"
                  style={{
                    width: isActive ? `${progress}%` : idx < activeIndex ? '100%' : '0%',
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
