'use client';

import React from 'react';

interface AddFolderModalProps {
  isOpen: boolean;
  folderName: string;
  onFolderNameChange: (value: string) => void;
  onAdd: () => void;
  onClose: () => void;
  className?: string;
}

export default function AddFolderModal({
  isOpen,
  folderName,
  onFolderNameChange,
  onAdd,
  onClose,
  className,
}: AddFolderModalProps) {
  if (!isOpen) return null;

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
        className={`relative box-border flex flex-col justify-center items-center bg-white border border-[#CCD5E3] rounded-[15px] ${className || ''}`}
        style={{
          width: '360px',
          height: '239px',
          padding: '32px 40px',
          gap: '24px',
        }}
      >
        {/* 닫기 버튼 */}
        <button
          onClick={onClose}
          className="absolute w-6 h-6 flex items-center justify-center rounded-full bg-[#E7EFFB] hover:opacity-80 transition-opacity focus:outline-none z-10"
          style={{
            left: '320px',
            top: '16px',
            width: '24px',
            height: '24px',
          }}
          aria-label="닫기"
        >
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '8px', height: '8px' }}>
            <path d="M1 1L7 7M7 1L1 7" stroke="#9FA6B2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* 제목 */}
        <h2 
          className="flex-none text-center"
          style={{ 
            fontFamily: 'Pretendard', 
            fontSize: '20px', 
            lineHeight: '24px', 
            fontWeight: 700, 
            color: '#373740',
            width: '74px',
            height: '24px',
          }}
        >
          폴더 추가
        </h2>

        {/* Frame 1123 - 입력 필드와 버튼 */}
        <div 
          className="flex flex-col items-start flex-none"
          style={{
            width: '280px',
            height: '126px',
            gap: '15px',
            padding: '0px',
          }}
        >
          {/* input */}
          <div
            className="box-border flex flex-row justify-center items-center flex-none bg-white rounded-lg"
            style={{
              width: '280px',
              height: '60px',
              padding: '18px 15px',
              border: '1px solid #CCD5E3',
            }}
          >
            {/* Frame 21 */}
            <div 
              className="flex flex-row items-center flex-none"
              style={{
                width: '250px',
                height: '24px',
                padding: '0px',
              }}
            >
              <input
                type="text"
                value={folderName}
                onChange={(e) => onFolderNameChange(e.target.value)}
                placeholder="내용 입력"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    onAdd();
                  } else if (e.key === 'Escape') {
                    onClose();
                  }
                }}
                className="bg-transparent border-none outline-none flex items-center grow placeholder:text-[#9FA6B2]"
                style={{
                  fontFamily: 'Pretendard',
                  width: '100%',
                  height: '24px',
                  fontSize: '16px',
                  lineHeight: '24px',
                  fontWeight: 400,
                  color: folderName ? '#373740' : '#9FA6B2',
                }}
              />
            </div>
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
              borderRadius: '8px',
              fontFamily: 'Pretendard',
              fontSize: '16px',
              lineHeight: '19px',
              fontWeight: 600,
            }}
          >
            <span
              className="flex items-center flex-none"
              style={{
                width: '56px',
                height: '19px',
              }}
            >
              추가하기
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
