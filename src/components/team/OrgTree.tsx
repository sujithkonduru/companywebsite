import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Minus,
  Plus,
  RotateCcw,
  Search,
  User,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { OrgNode, WingKey } from '../../types';
import { GitHubIcon, LinkedInIcon } from '../common/SocialIcons';

const WING_STYLES: Record<WingKey, { border: string; badge: string; label: string }> = {
  executive: {
    border: 'border-slate-800 dark:border-sky-400/50',
    badge: 'bg-slate-900 text-white dark:bg-sky-500/20 dark:text-sky-300',
    label: 'Executive',
  },
  'it-services': {
    border: 'border-blue-500/60',
    badge: 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300',
    label: 'IT Services',
  },
  edtech: {
    border: 'border-orange-500/60',
    badge: 'bg-orange-100 text-orange-800 dark:bg-orange-950/70 dark:text-orange-300',
    label: 'EdTech',
  },
  rnd: {
    border: 'border-purple-500/60',
    badge: 'bg-purple-100 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300',
    label: 'R&D',
  },
};

function matchesSearch(node: OrgNode, query: string): boolean {
  if (!query.trim()) return false;
  const q = query.toLowerCase();
  return (
    node.name.toLowerCase().includes(q) ||
    node.designation.toLowerCase().includes(q) ||
    node.shortLine.toLowerCase().includes(q)
  );
}

interface TreeNodeBranchProps {
  node: OrgNode;
  collapsedIds: Set<string>;
  onToggle: (id: string) => void;
  onSelect: (node: OrgNode) => void;
  searchQuery: string;
}

function TreeNodeBranch({
  node,
  collapsedIds,
  onToggle,
  onSelect,
  searchQuery,
}: TreeNodeBranchProps) {
  const style = WING_STYLES[node.wing];
  const hasChildren = Boolean(node.children && node.children.length > 0);
  const isCollapsed = collapsedIds.has(node.id);
  const isMatched = matchesSearch(node, searchQuery);

  const initials = node.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex flex-col items-center">
      {/* Node Card */}
      <div
        className={`relative w-56 rounded-2xl bg-white dark:bg-slate-900 border-2 ${style.border} p-4 shadow-sm transition-all hover:shadow-lg hover:-translate-y-0.5 ${
          isMatched ? 'ring-4 ring-sky-400/50 scale-[1.03]' : ''
        }`}
      >
        <button
          type="button"
          onClick={() => onSelect(node)}
          className="w-full text-left cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-display font-bold text-sm text-slate-800 dark:text-white overflow-hidden">
              {node.image ? (
                <img src={node.image} alt={node.name} className="h-full w-full object-cover" />
              ) : node.isConfirmed ? (
                initials
              ) : (
                <User className="h-5 w-5 text-slate-400" />
              )}
            </div>
            <div className="min-w-0">
              <div className="font-bold text-sm text-slate-900 dark:text-white truncate">{node.name}</div>
              <div className="text-[11px] font-medium text-sky-600 dark:text-teal-400 truncate">
                {node.designation}
              </div>
            </div>
          </div>

          <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{node.shortLine}</p>

          <div className="mt-3 flex items-center justify-between">
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${style.badge}`}>
              {style.label}
            </span>
            {!node.isConfirmed && <span className="text-[10px] font-mono text-slate-400">Editable</span>}
          </div>
        </button>

        {hasChildren && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggle(node.id);
            }}
            aria-label={isCollapsed ? `Expand ${node.name} branch` : `Collapse ${node.name} branch`}
            className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 shadow-xs hover:border-sky-500 cursor-pointer"
          >
            {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>

      {/* Children Branches (Desktop horizontal tree) */}
      {hasChildren && !isCollapsed && (
        <div className="mt-6 flex flex-col items-center">
          <div className="h-6 w-px bg-slate-300 dark:bg-slate-700" />
          <div className="flex flex-wrap lg:flex-nowrap justify-center gap-6 pt-4 border-t border-slate-300 dark:border-slate-700">
            {node.children!.map((child) => (
              <div key={child.id} className="relative flex flex-col items-center">
                <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 -mt-4 mb-0" />
                <TreeNodeBranch
                  node={child}
                  collapsedIds={collapsedIds}
                  onToggle={onToggle}
                  onSelect={onSelect}
                  searchQuery={searchQuery}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MobileVerticalNode({
  node,
  depth = 0,
  collapsedIds,
  onToggle,
  onSelect,
  searchQuery,
}: TreeNodeBranchProps & { depth?: number }) {
  const style = WING_STYLES[node.wing];
  const hasChildren = Boolean(node.children && node.children.length > 0);
  const isCollapsed = collapsedIds.has(node.id);
  const isMatched = matchesSearch(node, searchQuery);

  return (
    <div className={`${depth > 0 ? 'ml-5 pl-4 border-l-2 border-slate-200 dark:border-slate-800' : ''} space-y-3`}>
      <div
        className={`rounded-xl bg-white dark:bg-slate-900 border ${style.border} p-4 ${
          isMatched ? 'ring-2 ring-sky-400' : ''
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <button type="button" onClick={() => onSelect(node)} className="text-left flex-1 cursor-pointer">
            <div className="font-bold text-sm text-slate-900 dark:text-white">{node.name}</div>
            <div className="text-xs text-sky-600 dark:text-teal-400">{node.designation}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{node.shortLine}</div>
          </button>
          {hasChildren && (
            <button
              type="button"
              onClick={() => onToggle(node.id)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>

      {hasChildren && !isCollapsed && (
        <div className="space-y-3">
          {node.children!.map((child) => (
            <MobileVerticalNode
              key={child.id}
              node={child}
              depth={depth + 1}
              collapsedIds={collapsedIds}
              onToggle={onToggle}
              onSelect={onSelect}
              searchQuery={searchQuery}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function OrgTree({ root }: { root: OrgNode }) {
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(() => new Set());
  const [selectedNode, setSelectedNode] = useState<OrgNode | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [zoom, setZoom] = useState(0.95);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedNode(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleNode = (id: string) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const resetView = () => {
    setZoom(0.95);
    setPan({ x: 0, y: 0 });
  };

  const wingLegend = useMemo(
    () => [
      { label: 'Executive', color: 'bg-slate-900 dark:bg-sky-400' },
      { label: 'IT Services', color: 'bg-blue-500' },
      { label: 'EdTech', color: 'bg-orange-500' },
      { label: 'R&D', color: 'bg-purple-500' },
    ],
    []
  );

  const selectedInitials = selectedNode
    ? selectedNode.name
        .split(' ')
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : '';

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search employee or designation..."
            className="w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 pl-10 pr-4 py-2 text-sm text-slate-900 dark:text-white focus:border-sky-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
            {wingLegend.map((item) => (
              <span key={item.label} className="inline-flex items-center gap-1.5">
                <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                <span>{item.label}</span>
              </span>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-1.5 border-l border-slate-200 dark:border-slate-700 pl-4">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.55, +(z - 0.1).toFixed(2)))}
              aria-label="Zoom out"
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs w-12 text-center">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.4, +(z + 0.1).toFixed(2)))}
              aria-label="Zoom in"
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={resetView}
              aria-label="Reset tree view"
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Zoom/Pan Interactive Canvas */}
      <div
        className="hidden lg:block relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 grid-bg min-h-[640px] cursor-grab active:cursor-grabbing select-none p-8"
        onMouseDown={(e) => {
          setDragging(true);
          setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
        }}
        onMouseMove={(e) => {
          if (!dragging) return;
          setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
        }}
        onMouseUp={() => setDragging(false)}
        onMouseLeave={() => setDragging(false)}
      >
        <div
          className="origin-top flex justify-center transition-transform duration-75"
          style={{
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
          }}
        >
          <TreeNodeBranch
            node={root}
            collapsedIds={collapsedIds}
            onToggle={toggleNode}
            onSelect={setSelectedNode}
            searchQuery={searchQuery}
          />
        </div>
      </div>

      {/* Mobile Vertical Tree */}
      <div className="lg:hidden space-y-3">
        <MobileVerticalNode
          node={root}
          collapsedIds={collapsedIds}
          onToggle={toggleNode}
          onSelect={setSelectedNode}
          searchQuery={searchQuery}
        />
      </div>

      {/* Glassmorphism Profile Popup Modal */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedNode(null)}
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
                onClick={() => setSelectedNode(null)}
                aria-label="Close profile popup"
                className="absolute top-5 right-5 rounded-full p-2 bg-white/60 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Header with Portrait Image + Name + Designation */}
              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/80 dark:bg-slate-800/80 border border-white/60 dark:border-slate-700 shadow-sm overflow-hidden font-display text-xl font-bold text-slate-800 dark:text-white">
                  {selectedNode.image ? (
                    <img
                      src={selectedNode.image}
                      alt={selectedNode.name}
                      className="h-full w-full object-cover"
                    />
                  ) : selectedNode.isConfirmed ? (
                    selectedInitials
                  ) : (
                    <User className="h-8 w-8 text-slate-400" />
                  )}
                </div>

                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-0.5 text-[11px] font-mono mb-1.5 ${
                      WING_STYLES[selectedNode.wing].badge
                    }`}
                  >
                    {WING_STYLES[selectedNode.wing].label}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedNode.name}</h3>
                  <p className="text-sm font-medium text-sky-600 dark:text-teal-400">
                    {selectedNode.designation}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {selectedNode.bio}
              </p>

              {/* Roles & Responsibilities */}
              <div className="mt-5 rounded-2xl bg-white/55 dark:bg-slate-800/55 border border-white/40 dark:border-slate-700/60 p-4">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                  Roles &amp; Responsibilities
                </div>
                <ul className="space-y-2">
                  {selectedNode.responsibilities.map((item) => (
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

              {/* Skills */}
              <div className="mt-5">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Skills
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedNode.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg bg-white/70 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700 px-2.5 py-1 text-xs font-mono text-slate-700 dark:text-slate-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {(selectedNode.linkedin || selectedNode.github) && (
                <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-700/60 flex gap-3">
                  {selectedNode.linkedin && (
                    <a
                      href={selectedNode.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 dark:text-slate-300 hover:text-sky-600"
                    >
                      <LinkedInIcon className="h-5 w-5" />
                    </a>
                  )}
                  {selectedNode.github && (
                    <a
                      href={selectedNode.github}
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
    </div>
  );
}
