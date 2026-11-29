import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string; // Required for accessibility & SEO
  fallbackClassName?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
}

const resolveWebpSource = (src: string): string | null => {
  if (!src) return null;
  if (
    (src.startsWith('/images/') || src.startsWith('/team/') || src.startsWith('/assets/images/')) &&
    /\.(jpe?g)$/i.test(src)
  ) {
    return src.replace(/\.(jpe?g)$/i, '.webp');
  }
  return null;
};

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className = '',
  fallbackClassName = '',
  fetchPriority = 'auto',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const webpSrc = resolveWebpSource(src);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#070a09] border border-[#1e2d27] overflow-hidden ${className} ${fallbackClassName}`}
        aria-hidden="true"
      >
        <div className="text-[#7c8581] flex flex-col items-center gap-2">
          <ImageOff size={24} />
          <span className="text-xs font-mono">Image Unavailable</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#070a09] ${className}`}>
      <picture className="contents">
        {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
        <img
          src={src}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-opacity duration-500 ease-out ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          // @ts-ignore - React 18 typings expect fetchPriority while DOM attribute is lowercase
          fetchpriority={fetchPriority}
          decoding="async"
          loading={fetchPriority === 'high' ? 'eager' : 'lazy'}
          {...props}
        />
      </picture>
      {!isLoaded && (
        <div className="absolute inset-0 bg-[#0d1411] animate-pulse" aria-hidden="true" />
      )}
    </div>
  );
};

export default OptimizedImage;
