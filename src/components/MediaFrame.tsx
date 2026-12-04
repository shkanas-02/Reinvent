import { useState } from 'react';
import { Compass } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  heightClass?: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function MediaFrame({
  src,
  alt,
  heightClass = 'h-[210px] sm:h-[220px] md:h-[290px] lg:h-[360px] max-h-[220px] md:max-h-[300px] lg:max-h-[380px]',
  className = '',
  imgClassName = '',
  fallbackTitle = 'Reinvent Career',
  priority = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#E6EBDD] ${heightClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover object-center ${imgClassName}`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center bg-[#0F2E26] p-6 text-center"
          role="img"
          aria-label={alt}
        >
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B4D3E] text-[#C9A24B]">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="font-display text-sm font-semibold text-[#F7F1E3]">
            {fallbackTitle}
          </p>
        </div>
      )}
    </div>
  );
}
