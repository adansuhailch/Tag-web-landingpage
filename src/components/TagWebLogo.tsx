import React from 'react';

interface TagWebLogoProps {
  size?: number;
  inverted?: boolean;
  showWordmark?: boolean;
  className?: string;
}

/**
 * Tag Web Official Emblem Placeholder (Swappable Component)
 *
 * Represents interconnected web strands linking HTML, CSS, and JavaScript
 * nodes into the central Tag Web foundation.
 *
 * To swap in your production SVG file or image asset later:
 * replace the <svg> element below with your asset while keeping the props.
 */
export const TagWebLogo: React.FC<TagWebLogoProps> = ({
  size = 36,
  inverted = false,
  showWordmark = true,
  className = '',
}) => {
  const stroke = inverted ? '#FFFFFF' : '#0A0A0A';
  const fill = inverted ? '#0A0A0A' : '#FFFFFF';
  const centerFill = inverted ? '#FFFFFF' : '#0A0A0A';
  const centerText = inverted ? '#0A0A0A' : '#FFFFFF';

  return (
    <span
      className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer octagonal web frame & radial strands */}
        <polygon
          points="24,3 42,13 42,35 24,45 6,35 6,13"
          fill={fill}
          stroke={stroke}
          strokeWidth="2.5"
        />
        {/* Interconnecting cross strands */}
        <line x1="24" y1="3" x2="24" y2="45" stroke={stroke} strokeWidth="1.75" />
        <line x1="6" y1="13" x2="42" y2="35" stroke={stroke} strokeWidth="1.75" />
        <line x1="42" y1="13" x2="6" y2="35" stroke={stroke} strokeWidth="1.75" />
        {/* Inner structural ring connecting the three technology nodes */}
        <polygon
          points="24,10 36,30 12,30"
          fill="none"
          stroke={stroke}
          strokeWidth="2"
        />

        {/* Three technology nodes: HTML (top), CSS (bottom-right), JS (bottom-left) */}
        <rect x="20.5" y="6.5" width="7" height="7" fill="#FF6B35" stroke={stroke} strokeWidth="2" />
        <rect x="32.5" y="26.5" width="7" height="7" fill="#1D5FD6" stroke={stroke} strokeWidth="2" />
        <rect x="8.5" y="26.5" width="7" height="7" fill="#F5C400" stroke={stroke} strokeWidth="2" />

        {/* Central Tag Web node */}
        <rect
          x="16"
          y="16"
          width="16"
          height="16"
          fill={centerFill}
          stroke={stroke}
          strokeWidth="2"
        />
        <path
          d="M21 21.5L18.5 24L21 26.5M27 21.5L29.5 24L27 26.5M25 20.5L23 27.5"
          stroke={centerText}
          strokeWidth="1.8"
          strokeLinecap="square"
        />
      </svg>

      {showWordmark && (
        <span className="font-display text-xl font-bold tracking-tight">
          Tag Web
        </span>
      )}
    </span>
  );
};
