import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Compass,
  Cpu,
  Eye,
  FlaskConical,
  Layers,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ImageRevealCard } from '../components/common/ImageRevealCard';
import { Reveal } from '../components/common/Reveal';
import { Campus3DHero } from '../components/home/Campus3DHero';
import { Wings3DShowcase } from '../components/home/Wings3DShowcase';
import { PageTransition } from '../components/layout/PageTransition';
import { MISSION_VISION } from '../data/about';
import { PROJECT_CASE_STUDIES } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const APPROACH_STAGES = [
  {
    num: '01',
    title: 'Learn',
    description: 'Understanding problems, exploring knowledge, and developing skills.',
  },
  {
    num: '02',
    title: 'Build',
    description: 'Transforming ideas into applications, products, and practical solutions.',
  },
  {
    num: '03',
    title: 'Inspire',
    description: 'Encouraging innovation, experimentation, and meaningful impact.',
  },
];

const WHY_BENTO = [
  {
    title: 'Multiple Specialized Business Divisions',
    desc: 'Dedicated focus across EdTech, R&D, and IT Solutions under one parent vision.',
    icon: Layers,
    span: 'lg:col-span-2',
  },
  {
    title: 'Learning and Practical Development',
    desc: 'Hands-on robotics, AI bootcamps, and skill programs connected to real engineering.',
    icon: Lightbulb,
    span: 'lg:col-span-1',
  },
  {
    title: 'Technology-Driven Solutions',
    desc: 'Web, mobile, custom software, and server management built for reliability.',
    icon: Cpu,
    span: 'lg:col-span-1',
  },
  {
    title: 'Research-Oriented Thinking',
    desc: 'Experimentation, prototyping, and applied R&D solving real-world challenges.',
    icon: FlaskConical,
    span: 'lg:col-span-2',
  },
  {
    title: 'Collaborative Approach',
    desc: 'Working closely with institutions, students, and enterprises at every step.',
    icon: Users,
    span: 'lg:col-span-1',
  },
  {
    title: 'Continuous Innovation',
    desc: 'Evolving products and learning ecosystems as technology advances.',
    icon: Rocket,
    span: 'lg:col-span-2',
  },
];

const IMPACT_HIGHLIGHTS = [
  {
    label: 'Three Specialized Wings',
    value: 'EdTech · R&D · IT',
    detail: 'Integrated innovation ecosystem',
  },
  {
    label: 'Incorporated',
    value: 'Dec 2025',
    detail: 'Stackenzo Private Limited (Nellore, AP)',
  },
  {
    label: 'R&D Flagships',
    value: 'SkillEngine & EyeVision',
    detail: 'Applied AI & Computer Vision',
  },
  {
    label: 'Deployed IT Systems',
    value: 'HMS · HRM · Mobility',
    detail: 'Healthcare, workforce & travel platforms',
  },
];

export default function Home() {
  useDocumentTitle({
    title: 'Stackenzo Private Limited | Learn • Build • Inspire',
    description:
      'Stackenzo Private Limited unites EdTech, Research & Development (R&D), and IT Solutions to transform ideas into meaningful innovation.',
  });

  const approachRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !approachRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.approach-stage', {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: approachRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, approachRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  // Order verified projects: EdTech -> R&D -> IT Solutions
  const featuredProjects = [
    ...PROJECT_CASE_STUDIES.filter((p) => p.department === 'EdTech').slice(0, 2),
    ...PROJECT_CASE_STUDIES.filter((p) => p.department === 'R&D').slice(0, 2),
    ...PROJECT_CASE_STUDIES.filter((p) => p.department === 'IT Services').slice(0, 2),
  ];

  return (
    <PageTransition>
      {/* 1. PHOTOREALISTIC ARCHITECTURAL 3D CAMPUS HERO (15s 5-Scene GSAP Sequence) */}
      <Campus3DHero />

      {/* 2. ABOUT STACKENZO SECTION (Warm Off-White #FDF0E6) */}
      <section id="about-intro" className="py-24 sm:py-32 bg-[#FDF0E6] dark:bg-slate-950 text-slate-900 dark:text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#E8450A]">
                About Stackenzo
              </span>
              <h2 className="mt-3 text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.06]">
                More Than a Technology Company.
              </h2>
              <p className="mt-6 text-base sm:text-xl text-slate-700 dark:text-slate-300 leading-relaxed">
                Stackenzo is built around the idea that innovation happens when knowledge, technology, and
                experimentation come together. Through our three specialized business divisions, we work towards
                developing skills, delivering digital solutions, and exploring new possibilities through research
                and development.
              </p>
            </Reveal>
          </div>

          {/* Oversized Animated Keywords: LEARN · BUILD · INSPIRE */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-slate-900/10 dark:border-white/10 pt-12">
            {[
              { word: 'LEARN', note: 'EdTech · Curiosity & Practical Skills', color: 'text-[#E8450A]' },
              { word: 'BUILD', note: 'R&D & Engineering · Real Prototypes', color: 'text-[#C8963E]' },
              { word: 'INSPIRE', note: 'Ecosystem · Meaningful Future Impact', color: 'text-slate-900 dark:text-white' },
            ].map((item, idx) => (
              <Reveal key={item.word} delay={idx * 0.1}>
                <div className="group rounded-2xl bg-white/75 dark:bg-slate-900/70 border border-slate-900/10 dark:border-white/10 p-7 hover:-translate-y-1 transition-all duration-300 shadow-xs">
                  <div className={`font-display text-4xl sm:text-5xl font-extrabold tracking-tight ${item.color}`}>
                    {item.word}
                  </div>
                  <div className="mt-2 font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    {item.note}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Mission & Vision */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal delay={0.05}>
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-[#E8450A]/25 p-8 h-full shadow-xs">
                <div className="inline-flex items-center gap-2.5 text-[#E8450A] font-mono text-xs uppercase tracking-[0.22em]">
                  <Target className="h-4 w-4" />
                  <span>Our Mission</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {MISSION_VISION.missionPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#E8450A] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-[#C8963E]/30 p-8 h-full shadow-xs">
                <div className="inline-flex items-center gap-2.5 text-[#C8963E] font-mono text-xs uppercase tracking-[0.22em]">
                  <Eye className="h-4 w-4" />
                  <span>Our Vision</span>
                </div>
                <p className="mt-4 text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                  {MISSION_VISION.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. THREE BUSINESS WINGS – MAIN SHOWCASE (EdTech -> R&D -> IT Solutions) */}
      <section id="wings" className="py-24 sm:py-32 bg-[#0A0E1C] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C8963E]">
                Our Three Business Wings
              </span>
              <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight">
                Three Worlds. One Innovation Ecosystem.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                Explore each division below and navigate directly to its dedicated platform.
              </p>
            </Reveal>
          </div>

          <Wings3DShowcase />
        </div>
      </section>

      {/* 4. OUR APPROACH / HOW WE WORK */}
      <section ref={approachRef} className="py-24 sm:py-32 bg-[#FDF0E6] dark:bg-slate-950 text-slate-900 dark:text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#E8450A]">
              How We Work
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight">
              One Vision. Three Directions. Endless Possibilities.
            </h2>
          </div>

          <div className="mt-14 relative">
            {/* Connected Glowing Pathway Line */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-11 left-12 right-12 h-[2px] bg-gradient-to-r from-[#E8450A] via-[#C8963E] to-[#E8450A]"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {APPROACH_STAGES.map((stage) => (
                <div
                  key={stage.num}
                  className="approach-stage rounded-2xl bg-white dark:bg-slate-900 border border-slate-900/10 dark:border-white/10 p-8 shadow-sm"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E8450A] text-white font-mono text-sm font-bold shadow-[0_6px_18px_rgba(232,69,10,0.35)]">
                    {stage.num}
                  </div>
                  <h3 className="mt-5 text-2xl font-bold">{stage.title}</h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR WORK / SELECTED PROJECTS */}
      <section className="py-24 sm:py-32 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#E8450A]">
                Our Work
              </span>
              <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Selected Initiatives &amp; Platforms.
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white hover:border-[#E8450A] transition-colors self-start md:self-auto"
            >
              <span>View All Work</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.05}>
                <ImageRevealCard
                  title={project.title}
                  subtitle={project.clientOrIndustry}
                  badge={`${project.department} · ${project.category}`}
                  description={project.shortDescription}
                  tags={project.technologies}
                  image={project.image}
                  accentColor={
                    project.department === 'EdTech'
                      ? 'orange'
                      : project.department === 'R&D'
                      ? 'purple'
                      : 'blue'
                  }
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR IMPACT (Verified Milestones — No Fabricated Stats) */}
      <section className="py-20 bg-[#0A0E1C] text-white border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMPACT_HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.05}>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-6 h-full">
                  <div className="font-mono text-xs uppercase tracking-wider text-[#C8963E]">
                    {item.label}
                  </div>
                  <div className="mt-2 text-2xl font-display font-bold text-white">{item.value}</div>
                  <div className="mt-1 text-xs text-slate-400">{item.detail}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY STACKENZO (Bento Composition) */}
      <section className="py-24 sm:py-32 bg-[#FDF0E6] dark:bg-slate-950 text-slate-900 dark:text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#E8450A]">
              Why Stackenzo
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight">
              Different Disciplines. One Innovation Mindset.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_BENTO.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={idx * 0.05} className={card.span}>
                  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-900/10 dark:border-white/10 p-7 h-full shadow-xs hover:border-[#E8450A]/50 transition-colors">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDF0E6] dark:bg-slate-800 text-[#E8450A] mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-bold">{card.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. COLLABORATION SECTION */}
      <section className="py-24 sm:py-32 bg-gradient-to-br from-[#0A0E1C] via-[#171226] to-[#261109] text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#C8963E] mb-4">
              <Compass className="h-4 w-4" />
              <span>Collaborate With Stackenzo</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Have an Idea? Let&apos;s Build Something Meaningful.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Whether you are looking for educational initiatives, digital solutions, or research collaborations,
              Stackenzo is ready to explore possibilities with you.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E8450A] hover:bg-[#cf3c08] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_10px_28px_rgba(232,69,10,0.4)] transition-all"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#wings"
                className="inline-flex items-center gap-2 rounded-xl border border-[#C8963E]/60 bg-white/5 hover:bg-white/10 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#FDF0E6] transition-all"
              >
                <ShieldCheck className="h-4 w-4 text-[#C8963E]" />
                <span>Explore Our Wings</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
