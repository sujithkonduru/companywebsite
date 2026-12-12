import { useState } from 'react';

interface StackenzoLogoProps {
  className?: string;
  showWordmark?: boolean;
  lightText?: boolean;
}

/**
 * Renders the official Stackenzo full logo (/images/logo-01.png) when showWordmark is true,
 * or the 3-part orange emblem (/images/logo-icon.png) when icon-only is requested.
 */
export function StackenzoLogo({
  className = 'h-9 w-auto',
  showWordmark = true,
  lightText = false,
}: StackenzoLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span className="inline-flex items-center gap-2">
        <span
          className={`font-display text-base sm:text-lg font-extrabold tracking-[0.14em] ${
            lightText ? 'text-white' : 'text-slate-900 dark:text-white'
          }`}
        >
          STACKENZO
        </span>
      </span>
    );
  }

  if (!showWordmark) {
    return (
      <img
        src="/images/logo-icon.png"
        alt="Stackenzo"
        onError={() => setImgFailed(true)}
        className={className}
      />
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-xl transition-colors ${
        lightText
          ? 'bg-white/95 px-2.5 py-1 shadow-sm'
          : 'dark:bg-white/95 dark:px-2.5 dark:py-1'
      }`}
    >
      <img
        src="/images/logo-01.png"
        alt="Stackenzo — Learn. Build. Inspire."
        onError={() => setImgFailed(true)}
        className={className}
      />
    </span>
  );
}
