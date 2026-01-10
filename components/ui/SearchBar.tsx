import React from 'react';
import { cn } from '@/lib/utils';

interface SearchBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onClear?: () => void;
  size?: 'lg' | 'sm';
}

export default function SearchBar({
  placeholder = '링크를 검색해 보세요.',
  value = '',
  onChange,
  onClear,
  size = 'lg',
  className,
  ...props
}: SearchBarProps) {
  const isSmall = size === 'sm';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  const showClearButton = value && value.length > 0;

  return (
    <div
      className={cn(
        'box-border flex flex-row justify-between items-center',
        'bg-[#F5F5F5] rounded-[10px]',
        isSmall ? 'w-[325px] h-[43px] p-[13px] px-4' : 'w-[1060px] h-[54px] p-[15px] px-4',
        className
      )}
      {...props}
    >
      {/* Frame 4 - Search icon and text */}
      <div className={cn(
        'flex flex-row items-center flex-none',
        isSmall ? 'w-[142px] h-[17px] gap-1.5' : 'w-[163px] h-6 gap-4'
      )}>
        {/* Search icon */}
        <div className="w-4 h-4 flex-none flex items-center justify-center text-[#666666]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.84393 13.8363C11.1534 13.8363 13.8363 11.1534 13.8363 7.84393C13.8363 4.53444 11.1534 1.85156 7.84393 1.85156C4.53444 1.85156 1.85156 4.53444 1.85156 7.84393C1.85156 11.1534 4.53444 13.8363 7.84393 13.8363Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12.0117 12.3232L14.3611 14.6665" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        {/* Input field */}
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
          className={cn(
            'bg-transparent border-none outline-none flex-none text-[#666666] font-normal',
            isSmall ? 'w-[120px] h-[17px] text-sm leading-[17px]' : 'w-[137px] h-6 text-base leading-6'
          )}
        />
      </div>

      {/* Close button */}
      <button
        onClick={onClear}
        className={cn(
          'flex items-center justify-center rounded-full bg-[#CCD5E3]',
          'transition-opacity',
          showClearButton ? 'opacity-100' : 'opacity-0',
          'flex-none text-white',
          isSmall ? 'w-4 h-4' : 'w-6 h-6'
        )}
        aria-label="검색어 지우기"
      >
        <svg width={isSmall ? 5.33 : 8} height={isSmall ? 5.33 : 8} viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 1L7 7M7 1L1 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}

