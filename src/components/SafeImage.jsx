import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = '',
  loading = 'lazy',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EBF4FB] via-[#DCEBF7] to-[#C2DCEF] text-[#26416B] p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-full bg-white/80 flex items-center justify-center mb-3 shadow-sm">
          <Sparkles className="w-5 h-5 text-[#3B7A75]" aria-hidden="true" />
        </div>
        {fallbackTitle ? (
          <span className="font-display text-sm font-semibold tracking-tight">{fallbackTitle}</span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
