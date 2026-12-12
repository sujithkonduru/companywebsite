import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Cpu, FileText, FlaskConical, PlayCircle, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/common/Button';
import { Cinematic360Hero } from '../components/common/Cinematic360Hero';
import { ImageRevealCard } from '../components/common/ImageRevealCard';
import { Reveal } from '../components/common/Reveal';
import { SafeImage } from '../components/common/SafeImage';
import { SectionHeading } from '../components/common/SectionHeading';
import { PageTransition } from '../components/layout/PageTransition';
import {
  RND_PROBLEMS_SOLVED,
  RND_PRODUCTS,
  RND_PUBLICATIONS,
  RND_RESEARCH_AREAS,
} from '../data/rnd';
import { PROJECT_CASE_STUDIES } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { RnDProduct } from '../types';

export default function RnD() {
  useDocumentTitle({
    title: 'Research & Development (R&D) | STACKENZO',
    description:
      'Stackenzo R&D solves real-world technical challenges across AI, IoT, robotics, embedded systems, and automation.',
  });

  const [selectedProduct, setSelectedProduct] = useState<RnDProduct | null>(null);

  return (
    <PageTransition>
      {/* Hero: Right-Aligned Lab Card + Left Research Pipeline */}
      <Cinematic360Hero
        variant="rnd"
        layout="right-card"
        badge="R&D Wing • Real-World Problem Solving"
        badgeClass="border-[#C8963E]/45 bg-[#C8963E]/20 text-[#FDF0E6]"
        title="Exploring What’s Next. Engineering What Works."
        description="At Stackenzo R&D, we focus on finding real-world problems and engineering practical, scalable solutions for them across AI, robotics, and applied technology."
        posterSrc="/images/rnd/rnd-solutions.webp"
        overlayClassName="bg-gradient-to-l from-[#120D29]/92 via-[#070B19]/70 to-[#070B19]/45"
        rightSlot={
          <div className="rounded-3xl bg-[#0B0F24]/75 backdrop-blur-xl border border-[#C8963E]/30 p-6 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C8963E]">
              Applied Research Pipeline
            </div>
            {[
              '01 · Real-World Problem Discovery',
              '02 · AI & Embedded Hypothesis',
              '03 · Hardware & Software Prototyping',
              '04 · Field Validation & Deployment',
            ].map((step) => (
              <div
                key={step}
                className="rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-xs sm:text-sm font-mono text-slate-200"
              >
                {step}
              </div>
            ))}
          </div>
        }
      />

      {/* Problems We Solved (Alternating Left/Right Timeline) */}
      <section className="py-20 sm:py-28 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Problems We Solved"
            title="From Bottleneck to Breakthrough."
            description="Structured problem, approach, and impact case cards across our research initiatives."
          />

          <div className="mt-14 space-y-8">
            {RND_PROBLEMS_SOLVED.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <Reveal key={item.id} delay={idx * 0.06}>
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${
                      isEven ? '' : 'lg:flex-row-reverse'
                    }`}
                  >
                    <div
                      className={`lg:col-span-7 ${
                        isEven ? 'lg:order-1' : 'lg:order-2'
                      } rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-purple-200/80 dark:border-purple-900/50 p-7`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-xs uppercase tracking-wider text-purple-600 dark:text-purple-400">
                          {item.domain}
                        </span>
                        <FlaskConical className="h-4 w-4 text-emerald-500" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>

                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                        <div className="rounded-xl bg-white dark:bg-slate-800/70 p-4 border border-slate-200/70 dark:border-slate-700">
                          <div className="font-mono text-[11px] uppercase text-slate-500 mb-1">Problem</div>
                          <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm">{item.problem}</p>
                        </div>
                        <div className="rounded-xl bg-white dark:bg-slate-800/70 p-4 border border-slate-200/70 dark:border-slate-700">
                          <div className="font-mono text-[11px] uppercase text-purple-600 dark:text-purple-400 mb-1">
                            Our Approach
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm">{item.approach}</p>
                        </div>
                        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 p-4 border border-emerald-200/70 dark:border-emerald-900">
                          <div className="font-mono text-[11px] uppercase text-emerald-700 dark:text-emerald-400 mb-1">
                            Impact
                          </div>
                          <p className="text-slate-800 dark:text-emerald-100 text-xs sm:text-sm">{item.impact}</p>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-5 ${
                        isEven ? 'lg:order-2' : 'lg:order-1'
                      } hidden lg:flex items-center justify-center`}
                    >
                      <div className="rounded-2xl border border-dashed border-purple-300 dark:border-purple-800 px-8 py-10 text-center">
                        <div className="font-mono text-4xl font-bold text-purple-600/30 dark:text-purple-400/30">
                          0{idx + 1}
                        </div>
                        <div className="mt-2 font-mono text-xs uppercase tracking-widest text-slate-500">
                          R&amp;D Case Study
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Products */}
      <section className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Products"
            title="Products Born From Research."
            description="Inspect technical specifications, features, and demo previews."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {RND_PRODUCTS.map((prod, idx) => (
              <Reveal key={prod.id} delay={idx * 0.08}>
                <article className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs hover:border-purple-500/60 transition-all flex flex-col justify-between h-full">
                  <div>
                    <div className="h-60 bg-slate-100 dark:bg-slate-800">
                      <SafeImage src={prod.image} alt={prod.name} containerClassName="h-full w-full" />
                    </div>
                    <div className="p-7">
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{prod.name}</h3>
                      <p className="text-sm font-medium text-purple-600 dark:text-purple-400 mt-1">
                        {prod.tagline}
                      </p>
                      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {prod.description}
                      </p>
                      <ul className="mt-5 space-y-2">
                        {prod.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="px-7 pb-7 pt-3 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(prod)}
                      className="inline-flex items-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <Button to="/contact" size="sm" variant="outline">
                      Request Demo
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Research Areas, R&D Projects & Patents/Publications */}
      <section className="py-20 sm:py-28 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <SectionHeading
              eyebrow="R&D Department Projects"
              title="Research Prototypes & Lab Builds."
              description="Projects developed within Stackenzo’s Research & Development wing."
            />
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7">
              {PROJECT_CASE_STUDIES.filter((p) => p.department === 'R&D').map((proj) => (
                <ImageRevealCard
                  key={proj.id}
                  title={proj.title}
                  subtitle={proj.clientOrIndustry}
                  badge={proj.category}
                  description={`${proj.shortDescription} Impact: ${proj.result}`}
                  tags={proj.technologies}
                  image={proj.image}
                  accentColor="purple"
                  actionLabel="Hover for details"
                />
              ))}
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Research Domains" title="Core R&D Focus Areas." />
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {RND_RESEARCH_AREAS.map((area) => (
                <div
                  key={area.name}
                  className="rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-5"
                >
                  <Cpu className="h-5 w-5 text-purple-600 dark:text-purple-400 mb-3" />
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">{area.name}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">{area.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Publications & IP"
              title="Patents & Technical Notes."
              description="Editable placeholders for confirmed publications and patent disclosures."
            />
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {RND_PUBLICATIONS.map((pub) => (
                <div
                  key={pub.title}
                  className="rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-6 flex items-start gap-4"
                >
                  <FileText className="h-5 w-5 text-emerald-500 mt-1 shrink-0" />
                  <div>
                    <div className="font-mono text-xs text-purple-600 dark:text-purple-400">{pub.venue}</div>
                    <h3 className="font-bold text-slate-900 dark:text-white mt-1">{pub.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{pub.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Collaborate CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-700 via-indigo-800 to-emerald-700 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl sm:text-5xl font-bold">Collaborate With Us on Applied R&amp;D</h2>
          <p className="mt-4 text-base sm:text-lg text-purple-100 max-w-2xl mx-auto">
            Partner with Stackenzo R&amp;D on industry prototypes, academic research, or custom intelligent systems.
          </p>
          <div className="mt-8">
            <Button to="/contact" size="lg" variant="secondary">
              <span>Start an R&amp;D Conversation</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product modal"
                className="absolute top-5 right-5 rounded-lg p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {selectedProduct.name}
              </h3>
              <p className="text-sm text-purple-600 dark:text-purple-400 mt-1">{selectedProduct.tagline}</p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {selectedProduct.screenshots.map((shot, idx) => (
                  <div key={shot + idx} className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 h-36">
                    <SafeImage src={shot} alt={`${selectedProduct.name} screenshot ${idx + 1}`} containerClassName="h-full w-full" />
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <PlayCircle className="h-4 w-4 text-purple-500" />
                  <span>Demo Video Slot: {selectedProduct.demoVideo}</span>
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {selectedProduct.specs.map((s) => (
                  <div key={s.label} className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
                    <div className="text-[11px] font-mono uppercase text-slate-500">{s.label}</div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">{s.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <Button to="/contact" variant="primary" size="md">
                  Request Live Demo
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
