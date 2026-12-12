import { useMemo, useState } from 'react';
import { Cinematic360Hero } from '../components/common/Cinematic360Hero';
import { ImageRevealCard } from '../components/common/ImageRevealCard';
import { Reveal } from '../components/common/Reveal';
import { PageTransition } from '../components/layout/PageTransition';
import { PROJECT_CASE_STUDIES } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const DEPARTMENTS = ['All', 'EdTech', 'R&D', 'IT Services'] as const;

export default function Projects() {
  useDocumentTitle({
    title: 'Projects & Case Studies | STACKENZO',
    description: 'Explore Stackenzo delivered platforms and case studies across IT Services, R&D, and EdTech.',
  });

  const [activeDept, setActiveDept] = useState<string>('All');

  const filteredProjects = useMemo(() => {
    if (activeDept === 'All') return PROJECT_CASE_STUDIES;
    return PROJECT_CASE_STUDIES.filter((p) => p.department === activeDept);
  }, [activeDept]);

  return (
    <PageTransition>
      <Cinematic360Hero
        variant="projects"
        layout="split"
        badge="Projects & Case Studies"
        badgeClass="border-[#E8450A]/45 bg-[#E8450A]/20 text-[#FDF0E6]"
        title="Solutions Built for Real-World Impact."
        description="Explore Stackenzo delivered platforms and case studies across EdTech, Research & Development, and IT Services."
        posterSrc="/images/services/corporate-workspace.webp"
        rightSlot={
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: 'SkillEngine', tag: 'R&D · EdTech AI' },
              { name: 'EyeVision', tag: 'R&D · Vision AI' },
              { name: 'IRCSCH App', tag: 'IT · Healthcare' },
              { name: 'Car24 Travels', tag: 'IT · Mobility' },
            ].map((proj) => (
              <div
                key={proj.name}
                className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-4"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#E8450A]">{proj.tag}</div>
                <div className="font-bold text-white text-sm sm:text-base mt-1">{proj.name}</div>
              </div>
            ))}
          </div>
        }
      />

      <section className="py-16 sm:py-24 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-12">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setActiveDept(dept)}
                className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  activeDept === dept
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.04}>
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
    </PageTransition>
  );
}
