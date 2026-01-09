'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface DeleteModalProps {
  title?: string;
  folderName?: string;
  buttonLabel?: string;
  onDelete?: () => void;
  onClose?: () => void;
  className?: string;
}

export default function DeleteModal({
  title = '폴더삭제',
  folderName = '폴더명',
  buttonLabel = '삭제하기',
  onDelete,
  onClose,
  className,
}: DeleteModalProps) {
  if (!onClose) return null;

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{
        background: 'rgba(0, 0, 0, 0.4)',
        boxShadow: '0px 4px 25px rgba(0, 0, 0, 0.08)',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          'relative flex flex-col justify-center items-center',
          'bg-white border border-[#DEE2E6] rounded-[15px]',
          'w-[360px] h-[193px] p-8 px-10 gap-6',
          className
        )}
      >
      {/* 닫기 버튼 (우측 상단) */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-6 h-6 flex items-center justify-center rounded-full bg-[#E7EFFB] hover:opacity-80 transition-opacity focus:outline-none z-10 text-[#9FA6B2]"
        aria-label="닫기"
      >
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M1 1L7 7M7 1L1 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Frame 1039 - 제목, 설명 */}
      <div className="flex flex-col justify-end items-center w-[280px] h-[54px] gap-2 flex-none">
        {/* 제목 */}
        <h2 className="flex-none text-center font-bold text-xl leading-6 text-[#373740] h-6">
          {title}
        </h2>

        {/* 설명 */}
        <p className="flex-none text-center text-sm leading-[22px] font-normal text-[#9FA6B2] h-[22px]">
          {folderName}
        </p>
      </div>

      {/* CTA 버튼 */}
      <button
        onClick={onDelete}
        className="flex flex-row justify-center items-center w-[280px] h-[51px] px-5 py-4 gap-2.5 bg-[#FF5B56] text-[#F5F5F5] font-semibold text-base leading-[19px] rounded-lg transition-opacity hover:opacity-90 focus:outline-none flex-none"
      >
        {buttonLabel}
      </button>
    </div>
    </div>
  );
}

