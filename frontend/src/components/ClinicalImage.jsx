import React, { useEffect, useMemo, useRef, useState } from 'react';

/**
 * Derives up to two initials from a person or facility name.
 * Honorifics ("Dr.") are skipped so "Dr. Asha Rao" renders "AR".
 */
export const getInitials = (name = '') => {
  const words = String(name)
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w && !/^(dr|mr|mrs|ms|prof)$/i.test(w));
  if (words.length === 0) return '?';
  const first = words[0][0];
  const second = words.length > 1 ? words[1][0] : '';
  return (first + second).toUpperCase();
};

/**
 * ClinicalImage
 * Editorial-framed image with a three-tier fallback chain:
 *   src (API / Google Places proxy URL) -> fallbackSrc (local /images asset) -> initials tile.
 * Renders a pulse skeleton until the active tier has loaded. Any tier may be omitted.
 */
const ClinicalImage = ({
  src,
  fallbackSrc,
  alt = '',
  name,
  className = '',
  imgClassName = '',
  objectPosition = 'object-top',
  loading = 'lazy',
  tileClassName = '',
  tileTextClassName = 'text-lg',
}) => {
  const tiers = useMemo(() => {
    const list = [src, fallbackSrc].filter((u) => typeof u === 'string' && u.trim() !== '');
    return list.filter((u, i) => list.indexOf(u) === i);
  }, [src, fallbackSrc]);
  const tierKey = tiers.join('|');

  const [tier, setTier] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  // Restart the chain whenever the sources change (e.g. live preview while typing a URL).
  useEffect(() => {
    setTier(0);
    setLoaded(false);
  }, [tierKey]);

  // Cached images can finish before React attaches onLoad.
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) setLoaded(true);
  }, [tier, tierKey]);

  const current = tiers[tier];
  const showMonogram = !current;
  const label = name || alt;
  // `relative` would override an `absolute` passed via className (same specificity, later in the cascade).
  const positionClass = /\b(absolute|fixed|sticky)\b/.test(className) ? '' : 'relative';

  return (
    <div
      className={`${positionClass} overflow-hidden bg-slate-200 ${className}`}
      role={showMonogram ? 'img' : undefined}
      aria-label={showMonogram ? alt || name || 'No image available' : undefined}
    >
      {showMonogram ? (
        <div
          className={`absolute inset-0 flex items-center justify-center bg-slate-800 text-slate-100 select-none ${tileClassName}`}
        >
          <span className={`font-semibold tracking-wide leading-none ${tileTextClassName}`}>
            {getInitials(label)}
          </span>
        </div>
      ) : (
        <>
          {!loaded && (
            <div className="absolute inset-0 animate-pulse bg-slate-200 pointer-events-none" aria-hidden="true" />
          )}
          <img
            key={current}
            ref={(el) => {
              imgRef.current = el;
              if (el && el.complete && el.naturalWidth > 0 && !loaded) {
                setLoaded(true);
              }
            }}
            src={current}
            alt={alt}
            loading={loading}
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => {
              setLoaded(false);
              setTier((t) => t + 1);
            }}
            className={`h-full w-full object-cover ${objectPosition} contrast-[1.03] saturate-[0.92] transition-opacity duration-200 ${
              loaded ? 'opacity-100' : 'opacity-90'
            } ${imgClassName}`}
          />
        </>
      )}
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10" aria-hidden="true" />
    </div>
  );
};

export default ClinicalImage;
