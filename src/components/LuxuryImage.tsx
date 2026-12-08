import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  aspectRatioClass?: string;
  fallbackLabel?: string;
}

export function LuxuryImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  aspectRatioClass = '',
  fallbackLabel,
}: LuxuryImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#E8DCC8] via-[#F8F1E5] to-[#D9BD83]/40 ${aspectRatioClass} ${className}`}
    >
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#E8DCC8] via-[#F8F1E5] to-[#D9BD83]/30 animate-pulse"
        />
      )}

      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-all duration-700 ease-out ${
            loaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-[1.02] blur-sm'
          } ${imgClassName}`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#30251C] via-[#3E3024] to-[#A77B36]/80 text-[#F8F1E5]">
          <Sparkles className="w-6 h-6 text-[#D9BD83] mb-2" aria-hidden="true" />
          <span className="font-display text-lg tracking-wide text-[#FFFDF8]">
            {fallbackLabel || alt}
          </span>
        </div>
      )}
    </div>
  );
}
