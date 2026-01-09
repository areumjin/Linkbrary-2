import React from 'react';
import { cn } from '@/lib/utils';

interface StarProps {
  variant?: 'default' | 'filled';
  className?: string;
  size?: number;
  onClick?: () => void;
}

export default function Star({ 
  variant = 'default', 
  className,
  size = 30,
  onClick
}: StarProps) {
  const fillColor = variant === 'filled' ? '#6D6AFE' : '#000000';
  const fillOpacity = variant === 'filled' ? '1' : '0.2';
  const strokeColor = variant === 'filled' ? '#6D6AFE' : 'white';

  const starContent = (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 30 30" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
    >
      <path 
        d="M14.4863 0.557617C14.5222 0.480693 14.6321 0.480695 14.668 0.557617L18.6904 9.17285C18.8458 9.50566 19.1575 9.73916 19.5205 9.79492L28.5684 11.1846C28.6487 11.1969 28.6816 11.2952 28.625 11.3535L22.0371 18.1416C21.7949 18.3912 21.6845 18.7407 21.7402 19.084L23.29 28.6328C23.3034 28.7153 23.2156 28.7769 23.1426 28.7363L15.1113 24.2734C14.7791 24.0889 14.3752 24.0889 14.043 24.2734L6.01172 28.7363C5.9387 28.7769 5.85088 28.7153 5.86426 28.6328L7.41406 19.084C7.46977 18.7407 7.35942 18.3912 7.11719 18.1416L0.529297 11.3535C0.472714 11.2952 0.505643 11.1969 0.585938 11.1846L9.63379 9.79492C9.99684 9.73916 10.3085 9.50566 10.4639 9.17285L14.4863 0.557617Z" 
        fill={fillColor} 
        fillOpacity={fillOpacity} 
        stroke={strokeColor}
      />
    </svg>
  );

  if (onClick) {
    return (
      <button
        onClick={onClick}
        className="cursor-pointer focus:outline-none"
        aria-label={variant === 'filled' ? '즐겨찾기 해제' : '즐겨찾기 추가'}
      >
        {starContent}
      </button>
    );
  }

  return starContent;
}

