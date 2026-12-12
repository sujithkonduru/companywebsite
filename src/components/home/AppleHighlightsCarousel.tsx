import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../common/SafeImage';

const HIGHLIGHTS = [
  {
    id: 'h-it',
    eyebrow: 'IT Services',
    headline: 'Precision software engineering for modern enterprises.',
    image: '/images/services/software-engineering.webp',
    link: '/services',
  },
  {
    id: 'h-rnd',
    eyebrow: 'Research & Development',
    headline: 'Applied AI and computer vision built in our innovation lab.',
    image: '/images/rnd/ai-research.webp',
    link: '/rnd',
  },
  {
    id: 'h-edtech',
    eyebrow: 'EdTech & SkillEngine',
    headline: 'Intelligent assessments and personalized career roadmaps.',
    image: '/images/edtech/digital-learning.webp',
    link: '/edtech',
  },
  {
    id: 'h-culture',
    eyebrow: 'Collaborative Studio',
    headline: 'Engineers, researchers, and educators under one roof.',
    image: '/images/about/innovation-studio.webp',
    link: '/about',
  },
];

export function AppleHighlightsCarousel() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + HIGHLIGHTS.length) % HIGHLIGHTS.length);
  const next = () => setIndex((i) => (i + 1) % HIGHLIGHTS.length);

  const current = HIGHLIGHTS[index];

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-[28px] bg-slate-900 border border-slate-200 shadow-sm aspect-[16/10] sm:aspect-[21/9]">
        <SafeImage
          src={current.image}
          alt={current.headline}
          loading="lazy"
          containerClassName="h-full w-full"
          className="h-full w-full object-cover transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />

        <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FB923C]">
              {current.eyebrow}
            </span>
            <h3 className="mt-2 text-2xl sm:text-4xl font-semibold text-white leading-tight">
              {current.headline}
            </h3>
          </div>
          <Link
            to={current.link}
            className="inline-flex items-center justify-center rounded-full bg-white text-slate-900 hover:bg-orange-50 px-5 py-2.5 text-sm font-medium transition-colors shrink-0"
          >
            Learn more
          </Link>
        </div>
      </div>

      {/* Apple-style Pill Controls */}
      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous highlight"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 rounded-full bg-[#F5F5F7] px-4 py-2.5">
          {HIGHLIGHTS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Show highlight ${idx + 1}: ${item.eyebrow}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === index ? 'w-7 bg-[#EA580C]' : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next highlight"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
