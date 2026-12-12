import { ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface ImageRevealCardProps {
  title: string;
  subtitle?: string;
  badge?: string;
  description: string;
  tags?: string[];
  image: string;
  onClick?: () => void;
  actionLabel?: string;
  accentColor?: 'blue' | 'orange' | 'purple';
}

const ACCENT_CLASSES = {
  blue: 'bg-blue-600/90 text-white',
  orange: 'bg-orange-600/90 text-white',
  purple: 'bg-purple-600/90 text-white',
};

export function ImageRevealCard({
  title,
  subtitle,
  badge,
  description,
  tags = [],
  image,
  onClick,
  actionLabel = 'View Details',
  accentColor = 'blue',
}: ImageRevealCardProps) {
  return (
    <article
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className="group relative w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 md:h-80"
    >
      {/* Mobile Layout (< md): Photo + Always-Visible Content so touch users see everything */}
      <div className="flex flex-col md:hidden">
        <div className="relative h-48 w-full overflow-hidden">
          <SafeImage
            src={image}
            alt={title}
            loading="lazy"
            containerClassName="h-full w-full"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
          {badge && (
            <span
              className={`absolute top-3 left-3 inline-block rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-wider ${ACCENT_CLASSES[accentColor]}`}
            >
              {badge}
            </span>
          )}
        </div>

        <div className="p-5 flex flex-col justify-between gap-4 bg-slate-900/95">
          <div>
            <h3 className="text-lg font-bold text-white">{title}</h3>
            {subtitle && <p className="text-[11px] font-mono text-sky-300 mt-0.5">{subtitle}</p>}
            <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{description}</p>
          </div>

          {(tags.length > 0 || onClick) && (
            <div className="space-y-3 pt-1">
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-white/10 border border-white/15 px-2.5 py-0.5 text-[11px] font-mono text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {onClick && (
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300">
                  <span>{actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Desktop Layout (md+): Full-bleed Picture + Hover/Focus Reveal Overlay */}
      <div className="hidden md:block relative h-full w-full">
        <SafeImage
          src={image}
          alt={title}
          loading="lazy"
          containerClassName="h-full w-full"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0" />

        <div className="absolute bottom-0 left-0 right-0 p-6 transition-all duration-300 group-hover:opacity-0 group-hover:translate-y-2 group-focus-within:opacity-0">
          {badge && (
            <span
              className={`inline-block rounded-full px-3 py-1 text-[11px] font-mono uppercase tracking-wider mb-2.5 ${ACCENT_CLASSES[accentColor]}`}
            >
              {badge}
            </span>
          )}
          <h3 className="text-xl sm:text-2xl font-bold text-white">{title}</h3>
          {subtitle && <p className="text-xs font-mono text-slate-300 mt-1">{subtitle}</p>}
        </div>

        <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md p-6 flex flex-col justify-between opacity-0 translate-y-3 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
          <div>
            {badge && (
              <span
                className={`inline-block rounded-full px-3 py-1 text-[11px] font-mono uppercase tracking-wider mb-3 ${ACCENT_CLASSES[accentColor]}`}
              >
                {badge}
              </span>
            )}
            <h3 className="text-xl font-bold text-white">{title}</h3>
            {subtitle && <p className="text-xs font-mono text-sky-300 mt-0.5">{subtitle}</p>}
            <p className="mt-3 text-sm text-slate-200 leading-relaxed line-clamp-4">{description}</p>
          </div>

          <div className="space-y-3">
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-white/10 border border-white/15 px-2.5 py-0.5 text-[11px] font-mono text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {onClick && (
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300">
                <span>{actionLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
