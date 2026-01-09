'use client';

import React from 'react';

interface CheckIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
}

export default function CheckIcon({
  size = 13,
  color,
  strokeWidth = 1.5,
  className,
}: CheckIconProps) {
  return (
    <svg
      width={size}
      height={size * (11 / 13)}
      viewBox="0 0 13 11"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={color ? { color } : undefined}
    >
      <path
        d="M0.75 5.40726L4.34375 10.25L12 0.75"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}


