import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Palette,
  Smartphone,
  Wrench,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '../components/common/Button';
import { Cinematic360Hero } from '../components/common/Cinematic360Hero';
import { ImageRevealCard } from '../components/common/ImageRevealCard';
import { LogoCardGrid } from '../components/common/PartnerClientLogos';
import { Reveal } from '../components/common/Reveal';
import { SectionHeading } from '../components/common/SectionHeading';
import { PageTransition } from '../components/layout/PageTransition';
import { CLIENT_LOGOS } from '../data/logos';
import { PROJECT_CASE_STUDIES } from '../data/projects';
import { IT_SERVICES_LIST, PROCESS_STEPS, TECH_STACK } from '../data/services';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { ProjectCaseStudy } from '../types';

const ICON_MAP: Record<string, typeof Globe> = {
  Globe,
  Smartphone,
  Code2,
  Palette,
  Cloud,
  Brain,
  Cpu,
  Wrench,
};

const CATEGORIES = ['All', 'Web', 'Mobile', 'Software', 'AI'] as const;

export default function Services() {
  useDocumentTitle({
    title: 'IT Services | STACKENZO — Software, Web, Mobile, Cloud & AI/ML',
    description:
      'Custom software, web & mobile apps, UI/UX design, Cloud & DevOps, AI/ML, IoT solutions, and completed project case studies.',
  });

  const [filter, setFilter] = useState<string>('All');
  const [selectedCase, setSelectedCase] = useState<ProjectCaseStudy | null>(null);

  const itProjects = useMemo(
    () => PROJECT_CASE_STUDIES.filter((p) => p.department === 'IT Services'),
    []
  );

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return itProjects;
    return itProjects.filter((p) => p.category === filter);
  }, [filter, itProjects]);

  return (
    <PageTransition>
      {/* Hero Banner: Centered Tech Command + 4 Capability Pills */}
      <Cinematic360Hero
        variant="it"
        layout="centered"
        badge="IT Services Wing • Websites, Apps, SaaS & R&D Support"
        badgeClass="border-sky-400/40 bg-sky-500/20 text-sky-200"
        title="Engineering Reliable Software for Modern Enterprises."
        description="We design and build websites, mobile apps, and scalable SaaS applications—and provide dedicated software engineering support for R&D applications."
        posterSrc="/images/services/saas-engineering.webp"
        overlayClassName="bg-gradient-to-b from-[#041124]/85 via-[#070B19]/70 to-[#070B19]/92"
        bottomSlot={
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {['Website Design', 'Mobile Apps', 'SaaS Applications', 'R&D Software Support'].map((cap) => (
              <div
                key={cap}
                className="rounded-xl bg-white/10 backdrop-blur-md border border-sky-400/25 px-3 py-2.5 text-xs font-mono text-sky-100"
              >
                {cap}
              </div>
            ))}
          </div>
        }
      />

      {/* Our Services 8-Card Grid */}
      <section className="py-20 sm:py-28 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title="Full-Lifecycle Technology Delivery."
            description="Eight core engineering capabilities tailored for startups, enterprises, and institutions."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IT_SERVICES_LIST.map((srv, idx) => {
              const Icon = ICON_MAP[srv.iconName] ?? Code2;
              return (
                <Reveal key={srv.id} delay={idx * 0.04}>
                  <div className="group rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-blue-500/60 p-6 h-full transition-all duration-300 hover:-translate-y-1">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 mb-5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{srv.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {srv.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Process"
            title="Discover. Design. Develop. Deploy. Support."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 0.06}>
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 h-full">
                  <span className="font-mono text-xs text-blue-600 dark:text-blue-400">{step.step}</span>
                  <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Completed Projects Portfolio */}
      <section className="py-20 sm:py-28 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Completed Projects"
              title="Case Studies & Delivered Platforms."
              description="Filter by category and open any case study to inspect the problem, solution, tech used, and result."
            />

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    filter === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.05}>
                <ImageRevealCard
                  title={project.title}
                  subtitle={project.clientOrIndustry}
                  badge={project.category}
                  description={project.shortDescription}
                  tags={project.technologies}
                  image={project.image}
                  accentColor="blue"
                  actionLabel="View Case Study"
                  onClick={() => setSelectedCase(project)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Clients */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Clients"
            title="Organizations We Serve."
            description="Healthcare institutions and mobility platforms powered by Stackenzo IT Services."
          />
          <div className="mt-10">
            <LogoCardGrid items={CLIENT_LOGOS} />
          </div>
        </div>
      </section>

      {/* Tech Stack Strip & CTA */}
      <section className="py-20 bg-white dark:bg-[#070B19] border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Technology Stack
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs sm:text-sm font-mono text-slate-700 dark:text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-14">
            <Button to="/contact" size="lg" variant="primary">
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCase(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="Close case study"
                className="absolute top-5 right-5 rounded-lg p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {selectedCase.category} &bull; {selectedCase.clientOrIndustry}
              </span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {selectedCase.title}
              </h3>

              <div className="mt-6 space-y-4 text-sm sm:text-base">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
                  <div className="font-mono text-xs uppercase text-slate-500 mb-1">Problem</div>
                  <p className="text-slate-700 dark:text-slate-200">{selectedCase.problem}</p>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
                  <div className="font-mono text-xs uppercase text-slate-500 mb-1">Solution</div>
                  <p className="text-slate-700 dark:text-slate-200">{selectedCase.solution}</p>
                </div>
                <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 p-4">
                  <div className="font-mono text-xs uppercase text-blue-600 dark:text-blue-400 mb-1">Result</div>
                  <p className="text-slate-800 dark:text-slate-100">{selectedCase.result}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedCase.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-mono text-slate-700 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
