import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackIcon?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackIcon = 'target',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-low via-surface-card to-teal-dark/50 text-on-surface p-4 text-center ${className}`}
      >
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-teal-dark text-teal border border-teal/30">
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            {fallbackIcon}
          </span>
        </span>
        <span className="font-headline text-label-sm text-on-surface-variant">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
