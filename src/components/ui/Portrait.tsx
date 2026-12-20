/* eslint-disable @next/next/no-img-element */

/**
 * Head-to-shirt portrait. Uses /portrait-bust.webp when it exists (made by scripts/build-hero-assets.py),
 * otherwise a neutral grayscale avatar so nothing pretends to be a photo.
 */
export function Portrait({ hasPhoto, alt, className }: { hasPhoto: boolean; alt: string; className?: string }) {
  if (hasPhoto) {
    return <img src="/portrait-bust.webp" alt={alt} className={className} width={480} height={600} />;
  }
  return (
    <svg viewBox="0 0 120 150" role="img" aria-label={`${alt} (placeholder avatar)`} className={className}>
      <defs>
        <linearGradient id="pbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efece6" />
          <stop offset="1" stopColor="#dedad3" />
        </linearGradient>
      </defs>
      <rect width="120" height="150" fill="url(#pbg)" />
      <path d="M14 150c2-28 20-42 46-42s44 14 46 42z" fill="#ffffff" stroke="#c9c5be" />
      <path d="M48 108l12 16 12-16" fill="none" stroke="#c9c5be" />
      <rect x="51" y="86" width="18" height="24" rx="8" fill="#d2cec7" />
      <ellipse cx="60" cy="64" rx="22" ry="26" fill="#d9d5ce" />
      <path d="M37 62c0-20 10-31 23-31s24 10 24 30c-5-9-13-14-24-15-9 3-16 8-23 16z" fill="#3a3a3a" />
      <path d="M37 62c-2 14 0 30 4 40 2-12 1-28-4-40zM84 61c2 14 0 31-4 41-2-12-1-29 4-41z" fill="#3a3a3a" />
    </svg>
  );
}
