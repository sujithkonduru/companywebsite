import { ArrowRight, Bot, CheckCircle2, Code2, FlaskConical } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { WING_DESTINATIONS } from '../../data/navigation';
import { SafeImage } from '../common/SafeImage';

interface WingShowcaseItem {
  id: 'edtech' | 'rnd' | 'it';
  number: string;
  title: string;
  heading: string;
  description: string;
  itemsLabel: string;
  items: string[];
  ctaLabel: string;
  destination: string;
  image: string;
  icon: typeof Bot;
  bgGradient: string;
  accentBadge: string;
  ctaStyle: string;
}

const WINGS_SHOWCASE: WingShowcaseItem[] = [
  {
    id: 'edtech',
    number: 'WING 01',
    title: 'STACKENZO EDTECH',
    heading: 'Robotics, College Workshops & Bootcamps.',
    description:
      'Through hands-on robotics training, interactive college workshops, and intensive technical bootcamps, Stackenzo EdTech equips students with practical engineering skills.',
    itemsLabel: 'Core Programs',
    items: [
      'Robotics Programs & Lab Setup',
      'College Workshops',
      'Intensive Tech Bootcamps',
      'Hands-On STEM & Career Readiness',
    ],
    ctaLabel: 'Explore EdTech',
    destination: WING_DESTINATIONS.edtech.url,
    image: '/images/edtech/robotics-bootcamp.webp',
    icon: Bot,
    bgGradient: 'from-[#E8450A]/15 via-[#0F172A] to-[#0A0E1C]',
    accentBadge: 'border-[#E8450A]/40 bg-[#E8450A]/15 text-[#FDF0E6]',
    ctaStyle: 'bg-[#E8450A] hover:bg-[#cf3c08] text-white shadow-[0_10px_28px_rgba(232,69,10,0.35)]',
  },
  {
    id: 'rnd',
    number: 'WING 02',
    title: 'STACKENZO RESEARCH & DEVELOPMENT',
    heading: 'Finding Real-World Problems. Building Solutions.',
    description:
      'Our Research & Development wing focuses on identifying real-world problems and engineering practical, scalable solutions through applied research and prototyping.',
    itemsLabel: 'Core Focus',
    items: [
      'Real-World Problem Discovery',
      'Applied Solution Engineering',
      'AI & Computer Vision (SkillEngine & EyeVision)',
      'Hardware & Embedded Prototyping',
      'Experimental Technology Validation',
    ],
    ctaLabel: 'Explore R&D',
    destination: WING_DESTINATIONS.rnd.url,
    image: '/images/rnd/rnd-solutions.webp',
    icon: FlaskConical,
    bgGradient: 'from-[#C8963E]/15 via-[#131129] to-[#0A0E1C]',
    accentBadge: 'border-[#C8963E]/40 bg-[#C8963E]/15 text-[#FDF0E6]',
    ctaStyle: 'bg-[#C8963E] hover:bg-[#b58432] text-slate-950 font-bold shadow-[0_10px_28px_rgba(200,150,62,0.3)]',
  },
  {
    id: 'it',
    number: 'WING 03',
    title: 'STACKENZO IT SOLUTIONS',
    heading: 'Websites, Mobile Apps, SaaS & R&D Software Support.',
    description:
      'We design and build websites, mobile apps, and scalable SaaS applications—while providing full-stack software support to power our R&D applications.',
    itemsLabel: 'Core Capabilities',
    items: [
      'Website Design & Development',
      'Mobile App Development',
      'SaaS Application Engineering',
      'Software Support for R&D Applications',
      'Cloud & Server Management',
    ],
    ctaLabel: 'Explore IT Solutions',
    destination: WING_DESTINATIONS.it.url,
    image: '/images/services/saas-engineering.webp',
    icon: Code2,
    bgGradient: 'from-sky-500/15 via-[#0D172A] to-[#0A0E1C]',
    accentBadge: 'border-sky-400/40 bg-sky-500/15 text-sky-200',
    ctaStyle: 'bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold shadow-[0_10px_28px_rgba(56,189,248,0.28)]',
  },
];

export function Wings3DShowcase() {
  const [focusedId, setFocusedId] = useState<'edtech' | 'rnd' | 'it'>('edtech');

  return (
    <div className="space-y-10">
      {WINGS_SHOWCASE.map((wing, idx) => {
        const Icon = wing.icon;
        const isFocused = focusedId === wing.id;
        const reverseLayout = idx % 2 === 1;

        return (
          <article
            key={wing.id}
            onMouseEnter={() => setFocusedId(wing.id)}
            onClick={() => setFocusedId(wing.id)}
            className={`group relative overflow-hidden rounded-[32px] bg-gradient-to-br ${wing.bgGradient} border transition-all duration-500 p-7 sm:p-10 lg:p-12 ${
              isFocused
                ? 'border-[#C8963E]/60 shadow-[0_24px_80px_-20px_rgba(232,69,10,0.25)] scale-[1.005]'
                : 'border-white/10 opacity-90 hover:opacity-100'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Interactive 3D-Perspective Visual Stage */}
              <div className={`lg:col-span-6 ${reverseLayout ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-950/60 aspect-[16/10] shadow-2xl">
                  <SafeImage
                    src={wing.image}
                    alt={wing.title}
                    containerClassName="h-full w-full"
                    className={`h-full w-full object-cover transition-transform duration-700 ${
                      isFocused ? 'scale-105' : 'scale-100'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1C]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-mono backdrop-blur-md ${wing.accentBadge}`}>
                      <Icon className="h-3.5 w-3.5" />
                      <span>{wing.number}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Narrative & Dedicated Website CTA */}
              <div className={`lg:col-span-6 ${reverseLayout ? 'lg:order-1' : 'lg:order-2'} space-y-5`}>
                <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#C8963E]">
                  {wing.number} &bull; {wing.title}
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                  {wing.heading}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {wing.description}
                </p>

                <div>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-3">
                    {wing.itemsLabel}
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {wing.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 className="h-4 w-4 text-[#E8450A] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3">
                  {wing.destination.startsWith('http') ? (
                    <a
                      href={wing.destination}
                      className={`inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all group-hover:translate-x-0.5 ${wing.ctaStyle}`}
                    >
                      <span>{wing.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  ) : (
                    <Link
                      to={wing.destination}
                      className={`inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all group-hover:translate-x-0.5 ${wing.ctaStyle}`}
                    >
                      <span>{wing.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
