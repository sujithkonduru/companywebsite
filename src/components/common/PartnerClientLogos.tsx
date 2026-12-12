import type { LogoItem } from '../../data/logos';

function LogoMark({ id }: { id: string }) {
  switch (id) {
    case 'narayana-medical':
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="10" className="fill-blue-50 dark:fill-blue-950/70" />
          <path d="M17 11H23V17H29V23H23V29H17V23H11V17H17V11Z" className="fill-blue-600 dark:fill-blue-400" />
        </svg>
      );
    case 'ircs-cancer':
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="10" className="fill-rose-50 dark:fill-rose-950/70" />
          <path d="M17 11H23V17H29V23H23V29H17V23H11V17H17V11Z" className="fill-rose-600 dark:fill-rose-400" />
          <circle cx="20" cy="20" r="14" className="stroke-rose-300 dark:stroke-rose-700" strokeWidth="1.5" />
        </svg>
      );
    case 'car24travels':
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="10" className="fill-sky-50 dark:fill-sky-950/70" />
          <path
            d="M10 23L13 15H27L30 23V28H27V26H13V28H10V23Z"
            className="stroke-sky-600 dark:stroke-sky-400"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="14.5" cy="22.5" r="1.5" className="fill-sky-600 dark:fill-sky-400" />
          <circle cx="25.5" cy="22.5" r="1.5" className="fill-sky-600 dark:fill-sky-400" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="10" className="fill-slate-100 dark:fill-slate-800" />
          <path
            d="M12 20L20 12L28 20L20 28L12 20Z"
            className="stroke-teal-600 dark:stroke-teal-400"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="20" r="2.5" className="fill-sky-600 dark:fill-sky-400" />
        </svg>
      );
  }
}

export function LogoCardGrid({ items }: { items: LogoItem[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs hover:border-sky-400 transition-colors"
        >
          <LogoMark id={item.id} />
          <div className="min-w-0">
            <div className="font-bold text-sm text-slate-900 dark:text-white truncate">{item.name}</div>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate">{item.sector}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
