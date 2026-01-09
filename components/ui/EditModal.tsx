'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface EditModalProps {
  title?: string;
  placeholder?: string;
  buttonLabel?: string;
  defaultValue?: string;
  onSave?: (value: string) => void;
  onClose?: () => void;
  className?: string;
}

export default function EditModal({
  title = '폴더 이름 변경',
  placeholder = '내용 입력',
  buttonLabel = 'Label',
  defaultValue = '',
  onSave,
  onClose,
  className,
}: EditModalProps) {
  const [inputValue, setInputValue] = useState(defaultValue);

  useEffect(() => {
    setInputValue(defaultValue);
  }, [defaultValue]);

  if (!onClose) return null;

  const handleSave = () => {
    if (onSave && inputValue.trim()) {
      onSave(inputValue);
    }
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{
        background: 'rgba(0, 0, 0, 0.4)',
        boxShadow: '0px 4px 25px rgba(0, 0, 0, 0.08)',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          'relative flex flex-col justify-center items-center',
          'bg-white border border-[#CCD5E3] rounded-[15px]',
          'w-[360px] h-[238px] p-8 px-10 gap-6',
          className
        )}
      >
      {/* 닫기 버튼 (우측 상단) */}
      <button
        onClick={handleClose}
        className="absolute top-4 right-4 w-6 h-6 flex items-center justify-center rounded-full bg-[#E7EFFB] hover:opacity-80 transition-opacity focus:outline-none text-[#9FA6B2]"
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

      {/* 제목 */}
      <h2 className="flex-none font-bold text-xl leading-6 text-[#373740] w-[113px] h-6">
        {title}
      </h2>

      {/* Frame 1123 - Input과 CTA 버튼 */}
      <div className="flex flex-col items-start w-[280px] h-[126px] gap-[15px] flex-none">
        {/* Input */}
        <div className="box-border flex flex-row justify-center items-center w-[280px] h-[60px] px-[15px] py-[18px] bg-white border border-point rounded-lg flex-none">
          <div className="flex flex-row items-center w-[250px] h-6 flex-none">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={placeholder}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSave();
                } else if (e.key === 'Escape') {
                  handleClose();
                }
              }}
              autoFocus
              className="flex-grow w-full h-6 bg-transparent border-none outline-none text-base leading-6 font-normal text-[#373740] placeholder:text-[#9FA6B2]"
            />
          </div>
        </div>

        {/* CTA 버튼 */}
        <button
          onClick={handleSave}
          className="flex flex-row justify-center items-center w-[280px] h-[51px] px-5 py-4 gap-2.5 bg-gradient-to-r from-point to-[#6AE3FE] text-[#F5F5F5] font-semibold text-base leading-[19px] rounded-lg transition-opacity hover:opacity-90 focus:outline-none flex-none"
        >
          {buttonLabel}
        </button>
      </div>
    </div>
    </div>
  );
}

