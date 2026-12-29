import React from "react";

interface BrandLogoMarkProps {
  className?: string;
  size?: number;
}

/**
 * Custom Geometric Battery-Cell + High-Voltage Bolt Emblem for NEXCOLLE POWER.
 */
export function BrandLogoMark({ className, size = 24 }: BrandLogoMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Battery Top Terminal Posts */}
      <rect x="8.5" y="4.5" width="4" height="2.5" rx="1" fill="currentColor" opacity="0.95" />
      <rect x="19.5" y="4.5" width="4" height="2.5" rx="1" fill="currentColor" opacity="0.95" />
      {/* Outer Shield / Battery Housing Frame */}
      <rect
        x="5"
        y="7.5"
        width="22"
        height="19.5"
        rx="4.5"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      {/* High-Voltage Cranking Lightning Bolt */}
      <path
        d="M17.2 11.2L11.8 18.2H15.8L14.8 23.4L20.4 16.2H16.4L17.2 11.2Z"
        fill="#ffffff"
        stroke="#ffffff"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
