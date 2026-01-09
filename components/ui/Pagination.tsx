import React from 'react';
import { cn } from '@/lib/utils';

interface PaginationButtonProps {
  variant: 'chevron-left' | 'chevron-right' | 'number' | 'more';
  state?: 'default' | 'active';
  size?: 'lg' | 'sm';
  onClick?: () => void;
  disabled?: boolean;
  children?: React.ReactNode;
  className?: string;
}

function PaginationButton({
  variant,
  state = 'default',
  size = 'lg',
  onClick,
  disabled = false,
  children,
  className,
}: PaginationButtonProps) {
  const isActive = state === 'active';
  const isLg = size === 'lg';
  
  const baseStyles = 'flex items-center justify-center transition-colors';
  const sizeStyles = isLg 
    ? 'w-12 h-12 rounded-lg p-2.5' 
    : 'w-[34px] h-[34px] rounded-md p-2.5';
  const bgStyles = 'bg-[#F7F7F7]';
  const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:opacity-80';

  const strokeColor = isActive ? '#111111' : '#ABABAB'; // black or gray-300
  const textColor = isActive ? '#1F1F1F' : '#C4C4C4';
  const dotColor = isActive ? '#1F1F1F' : '#C4C4C4';

  const renderContent = () => {
    switch (variant) {
      case 'chevron-left':
        return (
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6"
          >
            <path 
              d="M15 18L9 12L15 6" 
              stroke={strokeColor} 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        );
      
      case 'chevron-right':
        return (
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6"
          >
            <path 
              d="M9 18L15 12L9 6" 
              stroke={strokeColor} 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        );
      
      case 'number':
        return (
          <span
            className={cn(
              'text-center leading-[26px]',
              isLg ? 'text-[18px]' : 'text-[16px]',
              isActive ? 'font-semibold' : 'font-normal'
            )}
            style={{ color: textColor }}
          >
            {children}
          </span>
        );
      
      case 'more':
        return (
          <div className="flex flex-row items-start" style={{ gap: '2px' }}>
            <div
              className="w-[3px] h-[3px] rounded-full"
              style={{ backgroundColor: dotColor }}
            />
            <div
              className="w-[3px] h-[3px] rounded-full"
              style={{ backgroundColor: dotColor }}
            />
            <div
              className="w-[3px] h-[3px] rounded-full"
              style={{ backgroundColor: dotColor }}
            />
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        baseStyles,
        sizeStyles,
        bgStyles,
        disabledStyles,
        className
      )}
      aria-label={
        variant === 'chevron-left' ? '이전 페이지' :
        variant === 'chevron-right' ? '다음 페이지' :
        variant === 'more' ? '더 보기' :
        `페이지 ${children}`
      }
    >
      {renderContent()}
    </button>
  );
}

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  size?: 'lg' | 'sm';
  className?: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  size = 'lg',
  className,
}: PaginationProps) {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const handlePageClick = (page: number) => {
    onPageChange(page);
  };

  const getVisiblePages = () => {
    const pages: (number | 'ellipsis')[] = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('ellipsis');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('ellipsis');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('ellipsis');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('ellipsis');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  const visiblePages = getVisiblePages();

  return (
    <div className={cn('flex items-center', className)} style={{ gap: '10px' }}>
      <PaginationButton
        variant="chevron-left"
        state={currentPage === 1 ? 'default' : 'active'}
        size={size}
        onClick={handlePrevious}
        disabled={currentPage === 1}
      />
      
      {visiblePages.map((page, index) => {
        if (page === 'ellipsis') {
          return (
            <PaginationButton
              key={`ellipsis-${index}`}
              variant="more"
              state="default"
              size={size}
              disabled
            />
          );
        }
        
        return (
          <PaginationButton
            key={page}
            variant="number"
            state={page === currentPage ? 'active' : 'default'}
            size={size}
            onClick={() => handlePageClick(page)}
          >
            {page}
          </PaginationButton>
        );
      })}
      
      <PaginationButton
        variant="chevron-right"
        state={currentPage === totalPages ? 'default' : 'active'}
        size={size}
        onClick={handleNext}
        disabled={currentPage === totalPages}
      />
    </div>
  );
}

