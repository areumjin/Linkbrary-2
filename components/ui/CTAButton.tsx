import React from 'react';
import { cn } from '@/lib/utils';

interface CTAButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'lg' | 'sm';
  children: React.ReactNode;
}

export default function CTAButton({
  size = 'lg',
  className,
  children,
  ...props
}: CTAButtonProps) {
  const baseStyles = 'flex flex-row items-center justify-center font-semibold text-[#F5F5F5] rounded-lg transition-opacity hover:opacity-90 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed gap-2.5';
  
  const sizeStyles = {
    lg: 'px-5 py-4 w-full max-w-[325px] md:max-w-[400px] h-[53px] text-[18px] leading-[22px]',
    sm: 'px-4 py-2.5 w-full max-w-[300px] h-[37px] text-[14px] leading-[17px]',
  };

  const gradientStyle = {
    background: 'linear-gradient(90.99deg, #6D6AFE 0.12%, #6AE3FE 101.84%)',
  };

  return (
    <button
      className={cn(baseStyles, sizeStyles[size], className)}
      style={gradientStyle}
      {...props}
    >
      {children}
    </button>
  );
}

