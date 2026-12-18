import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  GraduationCap,
  LayoutGrid,
  Network,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState, type ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { Cinematic360Hero } from '../components/common/Cinematic360Hero';
import { Reveal } from '../components/common/Reveal';
import { GitHubIcon, LinkedInIcon } from '../components/common/SocialIcons';
import { Tilt3DCard } from '../components/common/Tilt3DCard';
import { PageTransition } from '../components/layout/PageTransition';
import { OrgTree } from '../components/team/OrgTree';
import { ORG_TREE } from '../data/team';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { OrgNode, WingKey } from '../types';

type ViewMode = 'showcase' | 'org-tree';

interface WingMeta {
  label: string;
  shortLabel: string;
  tagline: string;
  glowColor: string;
  badge: string;
  gradient: string;
  ring: string;
  bar: string;
  dot: string;
  icon: ComponentType<{ className?: string }>;
}

const WING_ORDER: WingKey[] = ['executive', 'edtech', 'rnd', 'it-services'];

const WING_META: Record<WingKey, WingMeta> = {
  executive: {
    label: 'Executive Leadership',
    shortLabel: 'Executive',
    tagline: 'Corporate vision, strategic alliances, and cross-wing governance.',
    glowColor: 'rgba(200, 150, 62, 0.24)',
    badge:
      'bg-[#C8963E]/15 text-[#9A6E1F] dark:bg-[#C8963E]/20 dark:text-[#F4D59B] border border-[#C8963E]/35',
    gradient: 'from-[#C8963E]/25 via-[#E8450A]/10 to-transparent',
    ring: 'ring-[#C8963E]/40',
    bar: 'bg-gradient-to-r from-[#C8963E] to-[#E8450A]',
    dot: 'bg-[#C8963E]',
    icon: ShieldCheck,
  },
  edtech: {
    label: 'EdTech Wing',
    shortLabel: 'EdTech',
    tagline: 'Robotics labs, SkillEngine assessments, and campus STEM bootcamps.',
    glowColor: 'rgba(232, 69, 10, 0.24)',
    badge:
      'bg-[#E8450A]/12 text-[#C93605] dark:bg-[#E8450A]/20 dark:text-[#FF9E7A] border border-[#E8450A]/30',
    gradient: 'from-[#E8450A]/25 via-amber-500/10 to-transparent',
    ring: 'ring-[#E8450A]/40',
    bar: 'bg-gradient-to-r from-[#E8450A] to-amber-500',
    dot: 'bg-[#E8450A]',
    icon: GraduationCap,
  },
  rnd: {
    label: 'R&D Lab',
    shortLabel: 'R&D',
    tagline: 'Applied AI, EyeVision computer vision, and embedded hardware prototyping.',
    glowColor: 'rgba(139, 92, 246, 0.24)',
    badge:
      'bg-purple-500/12 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300 border border-purple-500/30',
    gradient: 'from-purple-500/25 via-fuchsia-500/10 to-transparent',
    ring: 'ring-purple-500/40',
    bar: 'bg-gradient-to-r from-purple-500 to-fuchsia-500',
    dot: 'bg-purple-500',
    icon: Cpu,
  },
  'it-services': {
    label: 'IT Services',
    shortLabel: 'IT Services',
    tagline: 'Full-stack software engineering, cloud reliability, and enterprise delivery.',
    glowColor: 'rgba(14, 165, 233, 0.24)',
    badge:
      'bg-sky-500/12 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300 border border-sky-500/30',
    gradient: 'from-sky-500/25 via-teal-400/10 to-transparent',
    ring: 'ring-sky-500/40',
    bar: 'bg-gradient-to-r from-sky-500 to-teal-400',
    dot: 'bg-sky-500',
    icon: Server,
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

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function MemberAvatar({
  member,
  size = 'md',
}: {
  member: OrgNode;
  size?: 'md' | 'lg';
}) {
  const meta = WING_META[member.wing];
  const dims = size === 'lg' ? 'h-20 w-20 text-2xl' : 'h-16 w-16 text-lg';

  return (
    <div
      className={`relative shrink-0 ${dims} rounded-2xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 ring-2 ${meta.ring} flex items-center justify-center overflow-hidden font-display font-bold text-slate-900 dark:text-white shadow-sm`}
    >
      {member.image ? (
        <img
          src={member.image}
          alt={`${member.name} — ${member.designation}`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      ) : member.isConfirmed ? (
        <span>{getInitials(member.name)}</span>
      ) : (
        <User className="h-7 w-7 text-slate-400 dark:text-slate-500" />
      )}
    </div>
  );
}

function MemberCard({
  member,
  featured = false,
  onSelect,
}: {
  member: OrgNode;
  featured?: boolean;
  onSelect: (member: OrgNode) => void;
}) {
  const meta = WING_META[member.wing];
  const isPlaceholder = !member.isConfirmed;

  return (
    <Tilt3DCard
      glowColor={meta.glowColor}
      maxTilt={featured ? 6 : 8}
      className="h-full rounded-3xl"
    >
      <button
        type="button"
        onClick={() => onSelect(member)}
        className={`group relative w-full h-full text-left rounded-3xl overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between ${
          isPlaceholder
            ? 'bg-slate-50/75 dark:bg-slate-900/45 border border-dashed border-slate-300 dark:border-slate-700/80 hover:border-solid'
            : 'bg-white dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-xl'
        } ${featured ? 'p-7 sm:p-8' : 'p-6'}`}
      >
        {/* Top Wing Accent Bar */}
        <div aria-hidden="true" className={`absolute top-0 inset-x-0 h-1 ${meta.bar} opacity-80`} />

        {/* Subtle Header Glow */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-gradient-to-br ${meta.gradient} blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500`}
        />

        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4">
            <MemberAvatar member={member} size={featured ? 'lg' : 'md'} />

            <div className="flex flex-col items-end gap-1.5">
              <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-mono ${meta.badge}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                {meta.shortLabel}
              </span>
              {isPlaceholder && (
                <span className="rounded-full bg-slate-200/70 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  Open / Editable
                </span>
              )}
            </div>
          </div>

          <div className="mt-5">
            <h3
              className={`${
                featured ? 'text-xl sm:text-2xl' : 'text-lg'
              } font-bold text-slate-900 dark:text-white group-hover:text-[#E8450A] dark:group-hover:text-[#FF8A5B] transition-colors`}
            >
              {member.name}
            </h3>
            <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
              {member.designation}
            </p>
            <p className="mt-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
              {member.shortLine}
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800/80 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {member.skills.slice(0, featured ? 3 : 2).map((skill) => (
              <span
                key={skill}
                className="rounded-lg bg-slate-100 dark:bg-slate-800/90 px-2 py-0.5 text-[10px] font-mono text-slate-600 dark:text-slate-300"
              >
                {skill}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 dark:text-slate-400 group-hover:text-[#E8450A] dark:group-hover:text-[#FF8A5B] transition-colors shrink-0">
            Profile
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </button>
    </Tilt3DCard>
  );
}

export default function Team() {
  useDocumentTitle({
    title: 'Our Team | STACKENZO',
    description:
      'Meet the people behind Stackenzo across Executive Leadership, EdTech, R&D, and IT Services.',
  });

  const [viewMode, setViewMode] = useState<ViewMode>('showcase');
  const [wingFilter, setWingFilter] = useState<'all' | WingKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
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

  const wingCounts = useMemo(() => {
    const counts: Record<WingKey, number> = {
      executive: 0,
      edtech: 0,
      rnd: 0,
      'it-services': 0,
    };
    for (const m of allMembers) counts[m.wing] += 1;
    return counts;
  }, [allMembers]);

  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allMembers.filter((m) => {
      const matchesWing = wingFilter === 'all' || m.wing === wingFilter;
      if (!matchesWing) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.designation.toLowerCase().includes(q) ||
        m.shortLine.toLowerCase().includes(q) ||
        m.skills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [allMembers, wingFilter, searchQuery]);

  const groupedByWing = useMemo(() => {
    const wingsToShow = wingFilter === 'all' ? WING_ORDER : [wingFilter];
    return wingsToShow
      .map((wing) => ({
        wing,
        meta: WING_META[wing],
        members: filteredMembers.filter((m) => m.wing === wing),
      }))
      .filter((group) => group.members.length > 0);
  }, [filteredMembers, wingFilter]);

  const selectedIndex = useMemo(() => {
    if (!selectedMember) return -1;
    return filteredMembers.findIndex((m) => m.id === selectedMember.id);
  }, [filteredMembers, selectedMember]);

  useEffect(() => {
    if (!selectedMember) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedMember(null);
      } else if (e.key === 'ArrowRight' && filteredMembers.length > 1) {
        const nextIdx = (selectedIndex + 1) % filteredMembers.length;
        setSelectedMember(filteredMembers[nextIdx]);
      } else if (e.key === 'ArrowLeft' && filteredMembers.length > 1) {
        const prevIdx = (selectedIndex - 1 + filteredMembers.length) % filteredMembers.length;
        setSelectedMember(filteredMembers[prevIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedMember, selectedIndex, filteredMembers]);

  const handleHeroWingClick = (wing: WingKey) => {
    setViewMode('showcase');
    setWingFilter(wing);
    document.getElementById('team-directory')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PageTransition>
      {/* 100vh Hero: Centered Culture Header + Interactive Wing Telemetry Pills */}
      <Cinematic360Hero
        variant="stackenzo"
        layout="centered"
        badge="Our People & Wings"
        badgeClass="border-[#C8963E]/45 bg-[#C8963E]/20 text-[#FDF0E6]"
        title="The Minds Engineering Stackenzo."
        description="A multidisciplinary collective uniting executive strategy, EdTech educators, R&D researchers, and full-stack builders."
        posterSrc="/images/about/innovation-studio.webp"
        bottomSlot={
          <div className="flex flex-col items-center gap-5">
            <div className="flex flex-wrap justify-center gap-2.5">
              {WING_ORDER.map((wing) => {
                const meta = WING_META[wing];
                const Icon = meta.icon;
                return (
                  <button
                    key={wing}
                    type="button"
                    onClick={() => handleHeroWingClick(wing)}
                    className="group inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-[#C8963E]/35 hover:border-[#E8450A]/70 px-4 py-2 text-xs font-mono text-[#FDF0E6] transition-all cursor-pointer"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#C8963E] group-hover:text-[#FF8A5B] transition-colors" />
                    <span>{meta.label}</span>
                    <span className="rounded-full bg-white/15 px-1.5 py-0.5 text-[10px] font-bold">
                      {wingCounts[wing]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setViewMode('showcase');
                  document.getElementById('team-directory')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E8450A] to-[#C8963E] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-[#E8450A]/25 hover:brightness-110 transition-all cursor-pointer"
              >
                Explore Team
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode('org-tree');
                  document.getElementById('team-directory')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all cursor-pointer"
              >
                <Network className="h-4 w-4 text-[#C8963E]" />
                Interactive Org Matrix
              </button>
            </div>
          </div>
        }
      />

      {/* Directory & Org Matrix Section */}
      <section
        id="team-directory"
        className="relative py-20 sm:py-28 bg-slate-50 dark:bg-[#070B19] grid-bg"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Unified Command Bar: View Switcher, Search & Wing Filters */}
          <div className="rounded-3xl bg-white/85 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 shadow-sm mb-14">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* View Switcher */}
              <div className="inline-flex self-start rounded-2xl bg-slate-100 dark:bg-slate-800/90 p-1 border border-slate-200/70 dark:border-slate-700/70">
                <button
                  type="button"
                  onClick={() => setViewMode('showcase')}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    viewMode === 'showcase'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4 text-[#E8450A]" />
                  Wing Showcase
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('org-tree')}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    viewMode === 'org-tree'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Network className="h-4 w-4 text-[#C8963E]" />
                  Org Matrix
                </button>
              </div>

              {/* Search Input (Showcase Mode) */}
              {viewMode === 'showcase' && (
                <div className="relative w-full lg:w-80">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name, role, or skill..."
                    aria-label="Search team members"
                    className="w-full rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 pl-10 pr-9 py-2 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#E8450A]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Wing Filter Pills (Showcase Mode) */}
            {viewMode === 'showcase' && (
              <div className="mt-4 pt-4 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setWingFilter('all')}
                    className={`rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      wingFilter === 'all'
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    All Wings ({allMembers.length})
                  </button>
                  {WING_ORDER.map((wing) => {
                    const meta = WING_META[wing];
                    const active = wingFilter === wing;
                    return (
                      <button
                        key={wing}
                        type="button"
                        onClick={() => setWingFilter(wing)}
                        className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-gradient-to-r from-[#E8450A] to-[#C8963E] text-white shadow-xs'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${active ? 'bg-white' : meta.dot}`}
                        />
                        {meta.shortLabel} ({wingCounts[wing]})
                      </button>
                    );
                  })}
                </div>

                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Showing {filteredMembers.length} of {allMembers.length} roles
                </span>
              </div>
            )}
          </div>

          {/* Content Area: Showcase Chapters vs Interactive Org Tree */}
          {viewMode === 'org-tree' ? (
            <Reveal>
              <OrgTree root={ORG_TREE} />
            </Reveal>
          ) : groupedByWing.length === 0 ? (
            <div className="rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-12 text-center">
              <Sparkles className="h-8 w-8 text-[#E8450A] mx-auto mb-3" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                No matching team roles found
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 text-center">
                Try clearing your search query or switching back to All Wings.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setWingFilter('all');
                }}
                className="mt-5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-16">
              {groupedByWing.map(({ wing, meta, members }) => {
                const Icon = meta.icon;
                const isExecutive = wing === 'executive';

                return (
                  <div key={wing} className="space-y-7">
                    {/* Wing Chapter Header */}
                    <Reveal>
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
                        <div className="flex items-start gap-4">
                          <div
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${meta.gradient} border border-slate-200/80 dark:border-slate-700/80`}
                          >
                            <Icon className="h-6 w-6 text-slate-900 dark:text-white" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2.5">
                              <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
                              <span className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                                {members.length} {members.length === 1 ? 'Member' : 'Members'}
                              </span>
                            </div>
                            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                              {meta.label}
                            </h2>
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                              {meta.tagline}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Reveal>

                    {/* Bento Grid: Executive gets 2-column spotlight cards, Wings get 3-column responsive bento */}
                    <div
                      className={
                        isExecutive
                          ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                          : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                      }
                    >
                      {members.map((member, idx) => (
                        <Reveal key={member.id} delay={idx * 0.04}>
                          <MemberCard
                            member={member}
                            featured={isExecutive}
                            onSelect={setSelectedMember}
                          />
                        </Reveal>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Bottom Culture / Join CTA */}
          <Reveal delay={0.08}>
            <div className="mt-20 relative overflow-hidden rounded-3xl bg-[#0A0E1C] text-white border border-slate-800 p-8 sm:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#E8450A]/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#C8963E]/20 blur-3xl"
              />

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <span className="inline-block rounded-full border border-[#C8963E]/40 bg-[#C8963E]/15 px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.2em] text-[#FDF0E6] mb-3">
                    Collaborate &amp; Grow
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                    Want to build with Stackenzo’s engineering, EdTech, or R&amp;D wings?
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                    Whether you’re an institution seeking a robotics lab, an enterprise partner, or a builder looking to contribute—let’s connect.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E8450A] to-[#C8963E] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#E8450A]/25 hover:brightness-110 transition-all"
                  >
                    Get in Touch
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-all"
                  >
                    Our Story
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Editorial Glassmorphism Profile Drawer/Modal with Prev/Next Navigation */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedMember.name} profile`}
          >
            <motion.div
              key={selectedMember.id}
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl border border-white/60 dark:border-slate-700/70 shadow-[0_24px_80px_-16px_rgba(15,23,42,0.55)] max-h-[90vh] overflow-y-auto"
            >
              {/* Wing Gradient Header Strip */}
              <div
                className={`relative px-6 sm:px-8 pt-7 pb-6 bg-gradient-to-br ${
                  WING_META[selectedMember.wing].gradient
                } border-b border-slate-200/70 dark:border-slate-800`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-mono ${
                      WING_META[selectedMember.wing].badge
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        WING_META[selectedMember.wing].dot
                      }`}
                    />
                    {WING_META[selectedMember.wing].label}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {filteredMembers.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            const prevIdx =
                              (selectedIndex - 1 + filteredMembers.length) %
                              filteredMembers.length;
                            setSelectedMember(filteredMembers[prevIdx]);
                          }}
                          aria-label="Previous team member"
                          className="rounded-full p-2 bg-white/70 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const nextIdx = (selectedIndex + 1) % filteredMembers.length;
                            setSelectedMember(filteredMembers[nextIdx]);
                          }}
                          aria-label="Next team member"
                          className="rounded-full p-2 bg-white/70 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedMember(null)}
                      aria-label="Close profile popup"
                      className="rounded-full p-2 bg-white/70 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <MemberAvatar member={selectedMember} size="lg" />
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {selectedMember.name}
                    </h3>
                    <p className="text-sm font-medium text-[#E8450A] dark:text-[#FF8A5B]">
                      {selectedMember.designation}
                    </p>
                    <p className="mt-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                      {selectedMember.shortLine}
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {selectedMember.bio}
                </p>

                <div className="rounded-2xl bg-slate-50/90 dark:bg-slate-800/55 border border-slate-200/70 dark:border-slate-700/60 p-4 sm:p-5">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                    Roles &amp; Responsibilities
                  </div>
                  <ul className="space-y-2.5">
                    {selectedMember.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#E8450A] dark:text-[#FF8A5B] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                    Core Capabilities
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedMember.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 px-3 py-1 text-xs font-mono text-slate-700 dark:text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {(selectedMember.linkedin || selectedMember.github) && (
                  <div className="pt-4 border-t border-slate-200/70 dark:border-slate-700/60 flex items-center gap-3">
                    {selectedMember.linkedin && (
                      <a
                        href={selectedMember.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${selectedMember.name} LinkedIn`}
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-[#E8450A]"
                      >
                        <LinkedInIcon className="h-4 w-4" />
                        LinkedIn
                      </a>
                    )}
                    {selectedMember.github && (
                      <a
                        href={selectedMember.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${selectedMember.name} GitHub`}
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-[#E8450A]"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
