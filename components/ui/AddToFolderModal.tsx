'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import FolderList from '@/components/ui/FolderList';

interface Folder {
  id: number;
  name: string;
  linkCount: number;
  state?: 'default' | 'hover' | 'selected';
}

interface AddToFolderModalProps {
  title?: string;
  description?: string;
  folders?: Folder[];
  selectedFolderId?: number | null;
  buttonLabel?: string;
  onFolderClick?: (folderId: number) => void;
  onAdd?: () => void;
  onClose?: () => void;
  className?: string;
}

export default function AddToFolderModal({
  title = '폴더에 추가',
  description = '링크 주소',
  folders = [],
  selectedFolderId = null,
  buttonLabel = '추가하기',
  onFolderClick,
  onAdd,
  onClose,
  className,
}: AddToFolderModalProps) {
  // 닫기 아이콘 (X)
  const closeIcon = (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M1 1L7 7M7 1L1 7"
        stroke="#9FA6B2"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <div
      className={cn(
        'relative flex flex-col justify-center items-center',
        'bg-white border border-[#DEE2E6] rounded-[15px]',
        'w-[360px] h-[389px]',
        className
      )}
      style={{
        padding: '32px 40px',
        gap: '24px',
      }}
    >
      {/* 닫기 버튼 (우측 상단) */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-6 h-6 flex items-center justify-center rounded-full bg-[#E7EFFB] hover:opacity-80 transition-opacity focus:outline-none z-10"
        aria-label="닫기"
      >
        {closeIcon}
      </button>

      {/* Frame 1039 - 제목, 설명 */}
      <div
        className="flex flex-col justify-end items-center p-0 flex-none"
        style={{
          width: '280px',
          height: '54px',
          gap: '8px',
        }}
      >
        {/* 제목 */}
        <h2
          className="flex-none text-center"
          style={{
            fontFamily: 'Pretendard',
            fontSize: '20px',
            lineHeight: '24px',
            fontWeight: 700,
            color: '#373740',
            width: 'auto',
            height: '24px',
          }}
        >
          {title}
        </h2>

        {/* 설명 */}
        <p
          className="flex-none text-center"
          style={{
            fontFamily: 'Pretendard',
            fontSize: '14px',
            lineHeight: '22px',
            fontWeight: 400,
            color: '#9FA6B2',
            width: 'auto',
            height: '22px',
          }}
        >
          {description}
        </p>
      </div>

      {/* Frame 2608822 - 폴더 리스트 영역 */}
      <div
        className="flex flex-col items-start p-0 flex-none"
        style={{
          width: '280px',
          height: '172px',
          gap: '4px',
        }}
      >
        {folders.map((folder) => (
          <FolderList
            key={folder.id}
            folderName={folder.name}
            linkCount={folder.linkCount}
            state={selectedFolderId === folder.id ? 'selected' : (folder.state || 'default')}
            onClick={() => onFolderClick?.(folder.id)}
          />
        ))}
      </div>

      {/* CTA 버튼 */}
      <button
        onClick={onAdd}
        className="flex flex-row justify-center items-center flex-none font-semibold text-[#F5F5F5] rounded-lg transition-opacity hover:opacity-90 focus:outline-none"
        style={{
          width: '280px',
          height: '51px',
          padding: '16px 20px',
          gap: '10px',
          background: 'linear-gradient(90.99deg, #6D6AFE 0.12%, #6AE3FE 101.84%)',
          fontFamily: 'Pretendard',
          fontSize: '16px',
          lineHeight: '19px',
          fontWeight: 600,
        }}
      >
        {buttonLabel}
      </button>
    </div>
  );
}

