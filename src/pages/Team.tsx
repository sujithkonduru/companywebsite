import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, User, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Cinematic360Hero } from '../components/common/Cinematic360Hero';
import { Reveal } from '../components/common/Reveal';
import { GitHubIcon, LinkedInIcon } from '../components/common/SocialIcons';
import { PageTransition } from '../components/layout/PageTransition';
import { ORG_TREE } from '../data/team';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { OrgNode, WingKey } from '../types';

const WING_FILTERS: { key: 'all' | WingKey; label: string }[] = [
  { key: 'all', label: 'All Team' },
  { key: 'executive', label: 'Executive' },
  { key: 'edtech', label: 'EdTech' },
  { key: 'rnd', label: 'R&D' },
  { key: 'it-services', label: 'IT Services' },
];

const WING_BADGE: Record<WingKey, { label: string; badge: string; border: string }> = {
  executive: {
    label: 'Executive',
    badge: 'bg-slate-900 text-white dark:bg-sky-500/20 dark:text-sky-300',
    border: 'border-slate-200 dark:border-slate-800 hover:border-sky-500/60',
  },
  edtech: {
    label: 'EdTech',
    badge: 'bg-orange-100 text-orange-800 dark:bg-orange-950/70 dark:text-orange-300',
    border: 'border-slate-200 dark:border-slate-800 hover:border-orange-500/60',
  },
  rnd: {
    label: 'R&D',
    badge: 'bg-purple-100 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300',
    border: 'border-slate-200 dark:border-slate-800 hover:border-purple-500/60',
  },
  'it-services': {
    label: 'IT Services',
    badge: 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300',
    border: 'border-slate-200 dark:border-slate-800 hover:border-blue-500/60',
  },
};

function flattenTeam(node: OrgNode): OrgNode[] {
  const result: OrgNode[] = [node];
  if (node.children) {
    for (const child of node.children) {
      result.push(...flattenTeam(child));
    }
  }
  return result;
}

export default function Team() {
  useDocumentTitle({
    title: 'Our Team | STACKENZO',
    description:
      'Meet the people behind Stackenzo across Executive Leadership, EdTech, R&D, and IT Services.',
  });

  const [wingFilter, setWingFilter] = useState<'all' | WingKey>('all');
  const [selectedMember, setSelectedMember] = useState<OrgNode | null>(null);

  const allMembers = useMemo(() => {
    const order: Record<WingKey, number> = {
      executive: 0,
      edtech: 1,
      rnd: 2,
      'it-services': 3,
    };
    return flattenTeam(ORG_TREE).sort((a, b) => order[a.wing] - order[b.wing]);
  }, []);

  const visibleMembers = useMemo(() => {
    if (wingFilter === 'all') return allMembers;
    return allMembers.filter((m) => m.wing === wingFilter);
  }, [allMembers, wingFilter]);

  const getInitials = (name: string) =>
    name
      .split(' ')
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  return (
    <PageTransition>
      {/* 100vh Hero: Centered Culture Header + Department Strip */}
      <Cinematic360Hero
        variant="stackenzo"
        layout="centered"
        badge="Our Team"
        badgeClass="border-[#C8963E]/45 bg-[#C8963E]/20 text-[#FDF0E6]"
        title="The People Behind Stackenzo."
        description="Engineers, educators, and researchers driving EdTech, Research & Development, and IT Services."
        posterSrc="/images/about/innovation-studio.webp"
        bottomSlot={
          <div className="flex flex-wrap justify-center gap-2.5">
            {['Executive Leadership', 'EdTech Wing', 'R&D Lab', 'IT Services'].map((dept) => (
              <span
                key={dept}
                className="rounded-full bg-white/10 backdrop-blur-md border border-[#C8963E]/35 px-4 py-1.5 text-xs font-mono text-[#FDF0E6]"
              >
                {dept}
              </span>
            ))}
          </div>
        }
      />

      {/* Team Members Grid (Images, Names & Designations) */}
      <section className="py-20 sm:py-28 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-12 justify-center sm:justify-start">
            {WING_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setWingFilter(f.key)}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  wingFilter === f.key
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {visibleMembers.map((member, idx) => {
              const wing = WING_BADGE[member.wing];
              return (
                <Reveal key={member.id} delay={idx * 0.03}>
                  <button
                    type="button"
                    onClick={() => setSelectedMember(member)}
                    className={`group w-full text-left rounded-2xl bg-slate-50 dark:bg-slate-900/70 border ${wing.border} p-5 shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full flex flex-col justify-between`}
                  >
                    <div>
                      <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700/70 flex items-center justify-center">
                        {member.image ? (
                          <img
                            src={member.image}
                            alt={`${member.name} — ${member.designation}`}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-display text-xl font-bold text-slate-800 dark:text-white shadow-xs">
                            {member.isConfirmed ? (
                              getInitials(member.name)
                            ) : (
                              <User className="h-8 w-8 text-slate-400" />
                            )}
                          </div>
                        )}
                      </div>

                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-mono mb-2 ${wing.badge}`}>
                        {wing.label}
                      </span>
                      <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-teal-400 transition-colors">
                        {member.name}
                      </h2>
                      <p className="mt-1 text-xs font-medium text-sky-600 dark:text-teal-400">
                        {member.designation}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Glassmorphism Profile Popup on Click */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/50 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-white/50 dark:border-slate-700/70 p-6 sm:p-8 shadow-[0_24px_80px_-16px_rgba(15,23,42,0.45)] max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="Close profile popup"
                className="absolute top-5 right-5 rounded-full p-2 bg-white/60 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/80 dark:bg-slate-800/80 border border-white/60 dark:border-slate-700 shadow-sm overflow-hidden font-display text-xl font-bold text-slate-800 dark:text-white">
                  {selectedMember.image ? (
                    <img
                      src={selectedMember.image}
                      alt={selectedMember.name}
                      className="h-full w-full object-cover"
                    />
                  ) : selectedMember.isConfirmed ? (
                    getInitials(selectedMember.name)
                  ) : (
                    <User className="h-8 w-8 text-slate-400" />
                  )}
                </div>

                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-0.5 text-[11px] font-mono mb-1.5 ${
                      WING_BADGE[selectedMember.wing].badge
                    }`}
                  >
                    {WING_BADGE[selectedMember.wing].label}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedMember.name}</h3>
                  <p className="text-sm font-medium text-sky-600 dark:text-teal-400">
                    {selectedMember.designation}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {selectedMember.bio}
              </p>

              <div className="mt-5 rounded-2xl bg-white/55 dark:bg-slate-800/55 border border-white/40 dark:border-slate-700/60 p-4">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                  Roles &amp; Responsibilities
                </div>
                <ul className="space-y-2">
                  {selectedMember.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 text-sky-600 dark:text-teal-400 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Skills
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedMember.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg bg-white/70 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700 px-2.5 py-1 text-xs font-mono text-slate-700 dark:text-slate-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {(selectedMember.linkedin || selectedMember.github) && (
                <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-700/60 flex gap-3">
                  {selectedMember.linkedin && (
                    <a
                      href={selectedMember.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 dark:text-slate-300 hover:text-sky-600"
                    >
                      <LinkedInIcon className="h-5 w-5" />
                    </a>
                  )}
                  {selectedMember.github && (
                    <a
                      href={selectedMember.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 dark:text-slate-300 hover:text-sky-600"
                    >
                      <GitHubIcon className="h-5 w-5" />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
