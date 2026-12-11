import React from 'react';

export default function BrandLogo({ size = 'md' }) {
  const dimensions = size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={dimensions}
      aria-label="Memories 9 Monogram"
    >
      {/* Interlocking Serif M */}
      <text
        x="4"
        y="44"
        fill="#C6A368"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="40"
        fontWeight="600"
      >
        M
      </text>
      {/* Interlocking Serif 9 */}
      <text
        x="33"
        y="53"
        fill="#C6A368"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="36"
        fontWeight="600"
      >
        9
      </text>
    </svg>
  );
}
