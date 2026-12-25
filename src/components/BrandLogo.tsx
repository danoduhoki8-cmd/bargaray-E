import React, { useState } from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 40,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`rounded-xl bg-[#0F131A] border border-amber-500/40 flex items-center justify-center shrink-0 overflow-hidden ${className}`}
        aria-label="BARGARAY-e logo"
      >
        <svg viewBox="0 0 64 64" className="w-4/5 h-4/5" aria-hidden="true">
          <path
            d="M12 19C19 23 25 23 32 27C39 23 45 23 52 19C53 28 49 36 39 37C35 37.5 33.5 35.5 32 33C30.5 35.5 29 37.5 25 37C15 36 11 28 12 19Z"
            fill="#E11D48"
            stroke="#F59E0B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M32 37L44 44L32 56L20 44L32 37Z"
            fill="#E11D48"
            stroke="#F59E0B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="44.5" r="3" fill="#0F131A" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src="/logo.png"
      alt="BARGARAY-e"
      width={size}
      height={size}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ width: size, height: size }}
      className={`object-cover rounded-xl shrink-0 select-none ${className}`}
    />
  );
};
