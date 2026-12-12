import { useState, type ImgHTMLAttributes } from 'react';

interface SafeImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  alt: string;
  fallbackSrc?: string;
  containerClassName?: string;
}

const DEFAULT_FALLBACK = '/images/hero/hero-main.webp';

export function SafeImage({
  src,
  alt,
  fallbackSrc = DEFAULT_FALLBACK,
  containerClassName = '',
  className = '',
  loading = 'lazy',
  ...rest
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasFailed, setHasFailed] = useState(false);

  const handleError = () => {
    if (import.meta.env.DEV) {
      console.warn(`[SafeImage] Missing or failed image asset: ${imgSrc}. Falling back to ${fallbackSrc}`);
    }
    if (!hasFailed && imgSrc !== fallbackSrc) {
      setHasFailed(true);
      setImgSrc(fallbackSrc);
    }
  };

  return (
    <div className={`image-container ${containerClassName}`}>
      <img
        src={imgSrc}
        alt={alt}
        loading={loading}
        onError={handleError}
        className={className}
        {...rest}
      />
    </div>
  );
}
