import React from 'react';
import { cn } from '@/lib/utils';

interface FolderButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'lg' | 'sm';
  state?: 'default' | 'hover' | 'selected';
  children: React.ReactNode;
}

export default function FolderButton({
  size = 'lg',
  state = 'default',
  className,
  children,
  ...props
}: FolderButtonProps) {
  const isSelected = state === 'selected';
  const isHover = state === 'hover';
  
  const baseStyles = 'flex flex-col items-center justify-center border border-point rounded-[5px] transition-colors focus:outline-none text-center';
  
  const sizeStyles = {
    lg: 'px-3 py-2 w-[52px] h-[35px] text-[16px] leading-[19px]',
    sm: 'px-2.5 py-1.5 w-[45px] h-[29px] text-[14px] leading-[17px]',
  };

  const stateStyles = {
    default: 'bg-white text-black hover:bg-[#E7EFFB]',
    hover: 'bg-[#E7EFFB] text-black',
    selected: 'bg-point text-white hover:bg-point',
  };

  return (
    <button
      className={cn(
        baseStyles,
        sizeStyles[size],
        stateStyles[state],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

