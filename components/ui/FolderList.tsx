'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import CheckIcon from '@/components/ui/CheckIcon';

interface FolderListProps {
  folderName: string;
  linkCount?: number;
  state?: 'default' | 'hover' | 'selected';
  onClick?: () => void;
  className?: string;
}

export default function FolderList({
  folderName,
  linkCount = 0,
  state = 'default',
  onClick,
  className,
}: FolderListProps) {
  const baseStyles = cn(
    'flex flex-row items-start rounded-lg',
    'w-[280px] h-[40px]',
    state === 'default' && 'cursor-pointer',
    state === 'hover' && 'bg-[#F0F6FF] cursor-pointer',
    state === 'selected' && 'bg-[#F0F6FF] cursor-pointer',
    className
  );

  return (
    <div
      className={baseStyles}
      onClick={onClick}
      style={{
        padding: '8px',
        gap: '8px',
      }}
    >
      {state === 'selected' ? (
        /* Frame 2608821 - Selected 상태 */
        <div
          className="flex flex-row justify-between items-center p-0 flex-none"
          style={{
            width: '264px',
            height: '24px',
            gap: '8px',
          }}
        >
          {/* Frame 2608825 - 폴더 이름과 링크 개수 (왼쪽 정렬) */}
          <div
            className="flex flex-row items-center p-0 flex-none"
            style={{
              width: '130px',
              height: '24px',
              gap: '8px',
            }}
          >
            {/* 폴더 이름 */}
            <span
              className="flex-none flex items-center"
              style={{
                fontFamily: 'Pretendard',
                fontSize: '16px',
                lineHeight: '24px',
                fontWeight: 400,
                color: '#6D6AFE',
                width: '60px',
                height: '24px',
              }}
            >
              {folderName}
            </span>

            {/* 링크 개수 */}
            <span
              className="flex-none flex items-center"
              style={{
                fontFamily: 'Pretendard',
                fontSize: '14px',
                lineHeight: '17px',
                fontWeight: 400,
                color: '#9FA6B2',
                width: '62px',
                height: '17px',
              }}
            >
              {linkCount}개
            </span>
          </div>

          {/* 체크 아이콘 (오른쪽) */}
          <div
            className="flex-none flex items-center justify-center"
            style={{
              width: '14px',
              height: '14px',
            }}
          >
            <CheckIcon size={14} color="#6D6AFE" strokeWidth={1.5} />
          </div>
        </div>
      ) : (
        /* Frame 2608823 - Default/Hover 상태 */
        <div
          className="flex flex-row items-center p-0 flex-none"
          style={{
            width: '264px',
            height: '24px',
            gap: '8px',
          }}
        >
          {/* 폴더 이름 */}
          <span
            className="flex-none flex items-center"
            style={{
              fontFamily: 'Pretendard',
              fontSize: '16px',
              lineHeight: '24px',
              fontWeight: 400,
              color: '#373740',
              width: 'auto',
              height: '24px',
            }}
          >
            {folderName}
          </span>

          {/* 링크 개수 */}
          <span
            className="flex-none flex items-center"
            style={{
              fontFamily: 'Pretendard',
              fontSize: '14px',
              lineHeight: '17px',
              fontWeight: 400,
              color: '#9FA6B2',
              width: 'auto',
              height: '17px',
            }}
          >
            {linkCount}개
          </span>
        </div>
      )}
    </div>
  );
}

