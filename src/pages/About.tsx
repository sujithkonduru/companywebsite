import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/common/Reveal';
import { SafeImage } from '../components/common/SafeImage';
import { SectionHeading } from '../components/common/SectionHeading';
import { PageTransition } from '../components/layout/PageTransition';
import { CORE_VALUES, JOURNEY_TIMELINE, MISSION_VISION } from '../data/about';
import { THREE_WINGS } from '../data/home';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useReducedMotion } from '../hooks/useReducedMotion';

const VALUE_ICONS = [Lightbulb, ShieldCheck, Users, Award, BookOpen];

const STORY_CHAPTERS = [
  {
    id: 'explore',
    num: '01',
    tab: 'Explore · R&D',
    title: 'Finding Real-World Problems. Engineering Solutions.',
    wing: 'Research & Development',
    description:
      'We start by identifying practical industrial, healthcare, and educational bottlenecks—then experiment with AI, computer vision, and embedded systems to build working solutions.',
    highlights: ['Real-World Problem Discovery', 'SkillEngine & EyeVision', 'Applied Prototype Validation'],
    image: '/images/rnd/rnd-solutions.webp',
    accent: 'text-[#C8963E] border-[#C8963E]/50 bg-[#C8963E]/15',
  },
  {
    id: 'engineer',
    num: '02',
    tab: 'Engineer · IT',
    title: 'Designing Websites, Mobile Apps, SaaS & R&D Software.',
    wing: 'IT Services',
    description:
      'Our engineering wing turns concepts into fast, reliable websites, mobile apps, and multi-tenant SaaS products—while providing dedicated software architecture and support for R&D applications.',
    highlights: ['Websites & Mobile Applications', 'Cloud SaaS Platforms', 'Software Support for R&D'],
    image: '/images/services/saas-engineering.webp',
    accent: 'text-sky-300 border-sky-400/50 bg-sky-500/15',
  },
  {
    id: 'empower',
    num: '03',
    tab: 'Empower · EdTech',
    title: 'Robotics, College Workshops & Technical Bootcamps.',
    wing: 'EdTech',
    description:
      'We bridge the gap between classrooms and industry through hands-on robotics labs, interactive college workshops, and intensive technical bootcamps.',
    highlights: ['Turnkey Robotics Lab Setups', 'On-Campus College Workshops', 'Intensive Tech Bootcamps'],
    image: '/images/edtech/robotics-bootcamp.webp',
    accent: 'text-[#FDF0E6] border-[#E8450A]/60 bg-[#E8450A]/25',
  },
];

export default function About() {
  useDocumentTitle({
    title: 'About Stackenzo | Technology, Education & Innovation',
    description:
      'Discover Stackenzo’s story, mission, vision, core values, journey timeline, and three specialized business wings.',
  });

  const reducedMotion = useReducedMotion();
  const [activeHeroLens, setActiveHeroLens] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeMilestone, setActiveMilestone] = useState(0);

  const heroLenses = [
    {
      label: 'Innovation Studio',
      tag: 'Stackenzo HQ',
      image: '/images/about/innovation-studio.webp',
    },
    {
      label: 'Robotics & Workshops',
      tag: 'EdTech',
      image: '/images/edtech/robotics-bootcamp.webp',
    },
    {
      label: 'Applied Research Lab',
      tag: 'R&D',
      image: '/images/rnd/rnd-solutions.webp',
    },
    {
      label: 'SaaS & Engineering',
      tag: 'IT Services',
      image: '/images/services/saas-engineering.webp',
    },
  ];

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveHeroLens((prev) => (prev + 1) % 4);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const activeLens = heroLenses[activeHeroLens];
  const chapter = STORY_CHAPTERS[activeChapter];
  const milestone = JOURNEY_TIMELINE[activeMilestone];

  return (
    <PageTransition>
      {/* Interactive Layered Photographic Hero (No Globe) */}
      <section className="relative min-h-[100svh] lg:h-screen flex items-center pt-24 pb-12 overflow-hidden bg-[#070B19] text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLens.image}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-0"
          >
            <SafeImage
              src={activeLens.image}
              alt={activeLens.label}
              loading="eager"
              containerClassName="h-full w-full"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#070B19]/92 via-[#070B19]/72 to-[#070B19]/40"
            />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 rounded-3xl bg-white/10 backdrop-blur-2xl backdrop-saturate-150 border border-white/20 p-7 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.25)]">
            <span className="inline-block rounded-full border border-[#E8450A]/50 bg-[#E8450A]/20 px-4 py-1 text-xs font-mono uppercase tracking-[0.2em] text-[#FDF0E6] mb-4">
              About Stackenzo
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Bridging Industry, Education &amp; Innovation.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">
              Stackenzo is a technology-driven company operating across three interconnected wings—EdTech, Research
              &amp; Development, and IT Services. We believe hands-on STEM education, applied research, and software
              engineering belong together in one ecosystem.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E8450A] hover:bg-[#cf3c08] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(232,69,10,0.35)] transition-all"
              >
                <span>Explore Our Story</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/team"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors"
              >
                <span>Meet Our Team</span>
              </Link>
            </div>
          </div>

          {/* Stackenzo Logo Watermark in Open Space */}
          <div
            aria-hidden="true"
            className="lg:col-span-5 hidden lg:flex items-center justify-center pointer-events-none select-none"
          >
            <img
              src="/images/logo-icon.png"
              alt=""
              className="w-72 xl:w-88 h-auto opacity-15 drop-shadow-[0_0_60px_rgba(232,69,10,0.28)]"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 sm:py-28 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal>
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-8 sm:p-10 h-full">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#E8450A] mb-4">
                <Sparkles className="h-4 w-4" />
                <span>Our Mission</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Empowering Through Technology &amp; Education
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {MISSION_VISION.missionPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#E8450A] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-8 sm:p-10 h-full">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8963E] mb-4">
                <Compass className="h-4 w-4" />
                <span>Our Vision</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                A Globally Trusted Innovation Ecosystem
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {MISSION_VISION.vision}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive Story Tabs + Live Photographic Showcase (No Globe) */}
      <section id="how-it-works" className="py-20 sm:py-28 bg-[#070B19] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#E8450A]">
                How Stackenzo Works
              </span>
              <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                Explore. Engineer. Empower.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {STORY_CHAPTERS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveChapter(idx)}
                  className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-mono transition-all cursor-pointer ${
                    activeChapter === idx
                      ? 'bg-[#E8450A] text-white font-semibold shadow-[0_8px_24px_rgba(232,69,10,0.35)]'
                      : 'bg-white/8 text-slate-300 hover:bg-white/15 border border-white/10'
                  }`}
                >
                  {item.num} &middot; {item.tab}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-white/5 border border-white/12 p-6 sm:p-10"
            >
              <div className="lg:col-span-6 space-y-5">
                <span className={`inline-block rounded-full border px-3.5 py-1 text-xs font-mono ${chapter.accent}`}>
                  {chapter.wing}
                </span>
                <h3 className="text-2xl sm:text-4xl font-bold text-white leading-tight">{chapter.title}</h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{chapter.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {chapter.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="rounded-lg bg-white/8 border border-white/12 px-3 py-1.5 text-xs font-mono text-slate-200"
                    >
                      {hl}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/15">
                  <SafeImage
                    src={chapter.image}
                    alt={chapter.title}
                    containerClassName="h-full w-full"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Interactive Journey Milestone Stepper */}
      <section className="py-20 sm:py-28 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Journey"
            title="Milestones & Growth."
            description="Select any phase to inspect how Stackenzo is evolving."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              {JOURNEY_TIMELINE.map((item, idx) => {
                const isSelected = activeMilestone === idx;
                return (
                  <button
                    key={item.phase}
                    type="button"
                    onClick={() => setActiveMilestone(idx)}
                    className={`w-full text-left rounded-2xl border p-4 sm:p-5 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#E8450A] bg-[#FDF0E6]/70 dark:bg-[#E8450A]/15 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#E8450A]">
                        0{idx + 1} &middot; {item.phase}
                      </span>
                      <ArrowRight
                        className={`h-4 w-4 transition-transform ${
                          isSelected ? 'text-[#E8450A] translate-x-0.5' : 'text-slate-400'
                        }`}
                      />
                    </div>
                    <div className="mt-1 font-bold text-slate-900 dark:text-white">{item.title}</div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={milestone.phase}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-3xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-8 sm:p-10 shadow-sm"
                >
                  <span className="inline-block rounded-full bg-[#E8450A]/15 border border-[#E8450A]/30 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-[#E8450A]">
                    {milestone.phase}
                  </span>
                  <h3 className="mt-4 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                    {milestone.title}
                  </h3>
                  <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    {milestone.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Core Values"
            title="Principles That Guide Everything We Build."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CORE_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[idx];
              return (
                <Reveal key={val.title} delay={idx * 0.05}>
                  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 h-full shadow-xs hover:border-[#E8450A]/50 transition-colors">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#E8450A]/15 to-[#C8963E]/15 text-[#E8450A] mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{val.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three Wings Summary */}
      <section className="py-20 sm:py-28 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Structure" title="Three Specialized Wings." />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {THREE_WINGS.map((wing) => (
              <Link
                key={wing.key}
                to={wing.path}
                className="group rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 hover:border-[#E8450A]/60 transition-all hover:-translate-y-1"
              >
                <span
                  className={`inline-block rounded-full border px-3 py-1 text-[11px] font-mono mb-3 ${wing.badgeClass}`}
                >
                  {wing.badge}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#E8450A] transition-colors">
                  {wing.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{wing.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
