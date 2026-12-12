import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { FeatherOverlay } from './FeatherOverlay';
import { SafeImage } from './SafeImage';

interface VideoBackgroundProps {
  videoSrc: string;
  posterSrc?: string;
  lazy?: boolean;
  overlayClassName?: string;
  className?: string;
}

/**
 * Renders a looping, muted, playsInline background video with lazy-loading
 * and automatic photorealistic WebP poster fallback when no MP4 is present.
 */
export function VideoBackground({
  videoSrc,
  posterSrc = '/images/hero/hero-main.webp',
  lazy = true,
  overlayClassName = 'bg-slate-950/65 dark:bg-[#070B19]/75',
  className = '',
}: VideoBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(!lazy);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const videoFailed = failedSrc === videoSrc;

  useEffect(() => {
    if (!lazy || shouldLoadVideo) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [lazy, shouldLoadVideo]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {shouldLoadVideo && !videoFailed && !reducedMotion ? (
        <motion.video
          key={videoSrc}
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          muted
          loop
          playsInline
          initial={{ opacity: 0, scale: 1.06, filter: 'blur(8px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          onError={() => setFailedSrc(videoSrc)}
          className="h-full w-full object-cover"
        />
      ) : (
        <SafeImage
          src={posterSrc}
          alt=""
          loading={lazy ? 'lazy' : 'eager'}
          containerClassName="h-full w-full"
          className="h-full w-full object-cover"
        />
      )}
      <FeatherOverlay />
      <div className={`absolute inset-0 ${overlayClassName}`} />
    </div>
  );
}
