import React from 'react';
import { cn } from '@/lib/utils';

interface FABProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export default function FAB({
  icon,
  children,
  className,
  ...props
}: FABProps) {
  const defaultIcon = (
    <svg
      width="16"
      height="16"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-4 h-4"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.10036 0.533413C7.10036 0.238861 6.86158 7.85441e-05 6.56703 7.80383e-05C6.27247 7.82254e-05 6.03369 0.23886 6.03369 0.533413L6.0337 6.03406L0.533109 6.03406C0.238556 6.03406 -0.000226225 6.27284 -0.000226115 6.56739C-0.000226015 6.86195 0.238556 7.10073 0.533109 7.10073L6.0337 7.10073L6.0337 12.6014C6.0337 12.8959 6.27248 13.1347 6.56703 13.1347C6.86159 13.1347 7.10037 12.8959 7.10037 12.6014L7.10037 7.10073L12.6011 7.10073C12.8956 7.10073 13.1344 6.86195 13.1344 6.5674C13.1344 6.27285 12.8956 6.03406 12.6011 6.03406L7.10037 6.03406L7.10036 0.533413Z"
        fill="#E7EFFB"
      />
    </svg>
  );

  return (
    <button
      className={cn(
        'box-border flex flex-row items-center justify-center',
        'px-6 py-2',
        'w-[127px] h-[35px]',
        'bg-point border border-white rounded-[20px]',
        'transition-opacity hover:opacity-90',
        'focus:outline-none',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        className
      )}
      {...props}
    >
      {/* Frame 2608791 */}
      <div className="flex flex-row items-center gap-1 w-[79px] h-[19px] flex-none">
        {/* 폴더 추가 텍스트 */}
        <span className="w-[59px] h-[19px] text-[16px] leading-[19px] font-medium text-[#E7EFFB] tracking-[-0.3px] flex items-center text-center flex-none">
          {children}
        </span>
        {/* add 아이콘 */}
        <div className="w-4 h-4 flex-none flex items-center justify-center">
          {icon || defaultIcon}
        </div>
      </div>
    </button>
  );
}

