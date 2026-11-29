'use client';

import { useState } from 'react';

interface ProductImageProps {
  src?: string | null;
  alt: string;
  className?: string;
}

/**
 * Imagen de producto basada en ImageUrl. Se usa <img> porque las URLs las define
 * el administrador y pueden venir de cualquier dominio; si fallan, se muestra
 * un marcador neutro coherente con la paleta.
 */
export default function ProductImage({ src, alt, className = '' }: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`flex items-center justify-center bg-plata-borde/50 text-platino ${className}`} role="img" aria-label={alt}>
        <svg aria-hidden viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <circle cx="9" cy="10" r="1.8" />
          <path d="m4 18 5-5 3.5 3.5L15 14l5 4" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />
  );
}
