import React from 'react';
import { cn } from '@/lib/utils';

export interface SelectMenuItem {
  label: string;
  value: string;
  onClick?: () => void;
}

interface SelectMenuProps {
  items: SelectMenuItem[];
  selectedValue?: string;
  className?: string;
}

export default function SelectMenu({
  items,
  selectedValue,
  className,
}: SelectMenuProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-start p-0 gap-1',
        'bg-white rounded-lg',
        'shadow-[0px_2px_8px_rgba(51,50,54,0.1)]',
        'w-[100px]',
        className
      )}
    >
      <div className="flex flex-col items-start p-0 gap-0.5 w-[100px]">
        {items.map((item, index) => {
          const isSelected = item.value === selectedValue;
          
          return (
            <button
              key={item.value}
              onClick={item.onClick}
              className={cn(
                'flex flex-row justify-center items-center',
                'px-3 py-[7px] gap-2.5',
                'w-[100px] h-[31px]',
                'text-[14px] leading-[17px] font-normal',
                'transition-colors',
                'focus:outline-none',
                isSelected
                  ? 'bg-[#E7EFFB] text-point'
                  : 'text-[#333236] hover:bg-gray-100'
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

