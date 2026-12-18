import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Factory,
  GraduationCap,
  Layers,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AboutLaptopHero } from '../components/about/AboutLaptopHero';
import { Reveal } from '../components/common/Reveal';
import { SafeImage } from '../components/common/SafeImage';
import { SectionHeading } from '../components/common/SectionHeading';
import { Tilt3DCard } from '../components/common/Tilt3DCard';
import { PageTransition } from '../components/layout/PageTransition';
import {
  CORE_VALUES,
  ECOSYSTEM_BENEFITS,
  JOURNEY_TIMELINE,
  MISSION_VISION,
  STACKENZO_METHODOLOGY,
  STACKENZO_STRUCTURE,
} from '../data/about';
import { THREE_WINGS } from '../data/home';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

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

  const [activeChapter, setActiveChapter] = useState(0);
  const [activeMilestone, setActiveMilestone] = useState(0);

  const chapter = STORY_CHAPTERS[activeChapter];
  const milestone = JOURNEY_TIMELINE[activeMilestone];

  return (
    <PageTransition>
      {/* Interactive 3D Laptop + Google Search Hero */}
      <AboutLaptopHero />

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

      {/* Complete Organizational Structure & Closed-Loop Ecosystem */}
      <section className="py-20 sm:py-28 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="Our Structure"
            title="How Stackenzo Is Organized."
            description="One unified governance layer guiding three specialized wings that feed innovation, engineering, and talent into one another."
          />

          {/* Executive Governance Banner */}
          <Reveal>
            <div className="rounded-3xl bg-gradient-to-br from-[#0A0E1C] via-[#10172B] to-[#1A1320] text-white border border-white/10 p-7 sm:p-10 shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#C8963E]/45 bg-[#C8963E]/15 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.2em] text-[#FDF0E6]">
                    <Layers className="h-3.5 w-3.5 text-[#C8963E]" />
                    {STACKENZO_STRUCTURE.governance.badge}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                    {STACKENZO_STRUCTURE.governance.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {STACKENZO_STRUCTURE.governance.description}
                  </p>
                </div>
                <div className="lg:col-span-5 space-y-2.5">
                  {STACKENZO_STRUCTURE.governance.pillars.map((pillar) => (
                    <div
                      key={pillar}
                      className="flex items-center gap-3 rounded-2xl bg-white/6 border border-white/10 px-4 py-3 text-xs sm:text-sm text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#C8963E] shrink-0" />
                      <span>{pillar}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Three Specialized Wings */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {THREE_WINGS.map((wing) => (
              <Link
                key={wing.key}
                to={wing.path}
                className="group rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 hover:border-[#E8450A]/60 transition-all hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`inline-block rounded-full border px-3 py-1 text-[11px] font-mono mb-3 ${wing.badgeClass}`}
                  >
                    {wing.badge}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#E8450A] transition-colors">
                    {wing.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {wing.description}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-mono text-[#E8450A]">
                  <span>Explore Wing</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>

          {/* Closed-Loop Ecosystem Flow */}
          <Reveal delay={0.05}>
            <div className="rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#E8450A] mb-5">
                Closed-Loop Wing Synergy
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {STACKENZO_STRUCTURE.ecosystemLoop.map((item, idx) => (
                  <div
                    key={item.step}
                    className="relative rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs text-[#C8963E]">0{idx + 1}</span>
                      {idx < STACKENZO_STRUCTURE.ecosystemLoop.length - 1 && (
                        <ArrowRight className="hidden md:block h-4 w-4 text-slate-400" />
                      )}
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">{item.step}</h4>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stackenzo Methodology */}
      <section className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Methodology"
            title="From Real-World Problem to Scalable Impact."
            description="Every software build, R&D prototype, and institutional robotics lab follows a disciplined 4-stage engineering methodology."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STACKENZO_METHODOLOGY.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 0.05}>
                <div className="relative h-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#E8450A] to-[#C8963E] font-mono text-sm font-bold text-white shadow-sm">
                        {stage.step}
                      </span>
                      <Workflow className="h-4 w-4 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{stage.phase}</h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {stage.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800 space-y-2">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Key Outputs
                    </div>
                    {stage.deliverables.map((del) => (
                      <div
                        key={del}
                        className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E8450A] shrink-0" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Impact Section: Beneficial to Students, Industries & Businesses */}
      <section className="py-20 sm:py-28 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Ecosystem Impact"
            title="How Stackenzo Empowers Students, Industries & Businesses."
            description="By uniting education, applied research, and software delivery under one roof, Stackenzo creates measurable value for every stakeholder."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {ECOSYSTEM_BENEFITS.map((group, idx) => {
              const Icon =
                group.id === 'students'
                  ? GraduationCap
                  : group.id === 'industries'
                    ? Factory
                    : Briefcase;
              const accentStyles =
                group.accent === 'edtech'
                  ? {
                      glow: 'rgba(232, 69, 10, 0.22)',
                      bar: 'from-[#E8450A] to-amber-500',
                      badge: 'bg-[#E8450A]/12 text-[#E8450A] border-[#E8450A]/30',
                    }
                  : group.accent === 'rnd'
                    ? {
                        glow: 'rgba(139, 92, 246, 0.22)',
                        bar: 'from-purple-500 to-fuchsia-500',
                        badge:
                          'bg-purple-500/12 text-purple-600 dark:text-purple-300 border-purple-500/30',
                      }
                    : {
                        glow: 'rgba(14, 165, 233, 0.22)',
                        bar: 'from-sky-500 to-teal-400',
                        badge: 'bg-sky-500/12 text-sky-600 dark:text-sky-300 border-sky-500/30',
                      };

              return (
                <Reveal key={group.id} delay={idx * 0.06}>
                  <Tilt3DCard glowColor={accentStyles.glow} maxTilt={7} className="h-full rounded-3xl">
                    <div className="relative h-full rounded-3xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-7 sm:p-8 flex flex-col justify-between overflow-hidden">
                      <div
                        aria-hidden="true"
                        className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${accentStyles.bar}`}
                      />

                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${accentStyles.badge}`}
                          >
                            <Icon className="h-6 w-6" />
                          </div>
                          <span className="font-mono text-xs text-slate-400">0{idx + 1}</span>
                        </div>

                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                          {group.audience}
                        </h3>
                        <p className="mt-1 text-xs font-mono text-[#E8450A]">{group.tagline}</p>
                        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {group.summary}
                        </p>

                        <ul className="mt-5 space-y-2.5">
                          {group.benefits.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                            >
                              <CheckCircle2 className="h-4 w-4 text-[#E8450A] mt-0.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 pt-5 border-t border-slate-200/80 dark:border-slate-800">
                        <Link
                          to={group.ctaPath}
                          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white hover:text-[#E8450A] dark:hover:text-[#FF8A5B] transition-colors"
                        >
                          <span>{group.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </Tilt3DCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
