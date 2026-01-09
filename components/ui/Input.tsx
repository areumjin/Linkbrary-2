'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import EyeIcon from './EyeIcon';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  state?: 'default' | 'active' | 'error';
  showIcon?: boolean;
  errorMessage?: string;
  onChange?: (value: string) => void;
}

export default function Input({
  state = 'default',
  showIcon = false,
  errorMessage = '내용을 다시 작성해주세요',
  placeholder = '내용 입력',
  value = '',
  onChange,
  type = 'text',
  className,
  ...props
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [inputValue, setInputValue] = useState<string>(typeof value === 'string' ? value : String(value || ''));

  // 외부 value prop과 동기화
  useEffect(() => {
    setInputValue(typeof value === 'string' ? value : String(value || ''));
  }, [value]);

  const isActive = state === 'active';
  const isError = state === 'error';
  const isPassword = type === 'password';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Border color based on state
  const borderColor = isError ? '#FF5B56' : isActive ? '#6D6AFE' : '#CCD5E3';
  
  // Text color based on state
  // active나 error 상태이거나 입력값이 있으면 검은색, 아니면 회색
  const textColor = (isActive || isError || inputValue) ? '#373740' : '#9FA6B2';

  // Loading dots (for state=default, icon=yes)
  // 눈 아이콘이 비활성화(closed)일 때는 로딩 점 표시, 활성화(open)일 때는 실제 텍스트 표시
  // 하지만 실제로는 입력이 가능해야 하므로 로딩 점은 표시하지 않음
  const shouldShowLoadingDots = false; // showIcon && isPassword && !showPassword;

  return (
    <div className="flex flex-col items-start gap-3">
      {/* Input container */}
      <div
        className={cn(
          'box-border flex flex-row justify-center items-center',
          'w-full max-w-[325px] md:max-w-[400px] h-[60px]',
          'bg-white rounded-lg',
          className
        )}
        style={{
          paddingTop: '18px',
          paddingBottom: '18px',
          paddingLeft: '15px',
          paddingRight: '15px',
          border: `1px solid ${borderColor}`,
        }}
      >
        {/* Frame 21 - Input content */}
        <div 
          className={cn(
            "flex flex-row items-center p-0 h-6 grow",
            shouldShowLoadingDots ? "justify-between" : "",
            "md:w-[370px]"
          )}
          style={{ 
            width: '295px',
            height: '24px',
            maxWidth: '100%'
          }}
        >
          {/* Loading dots (눈 아이콘이 비활성화일 때만 표시, 입력 내용 길이에 맞게) */}
          {shouldShowLoadingDots && (
            <div className="flex flex-row items-start gap-1.5 h-1 flex-none">
              {[...Array(Math.max(1, inputValue.length))].map((_, i) => (
                <div
                  key={i}
                  className="w-1 h-1 rounded-full bg-[#373740] flex-none"
                />
              ))}
            </div>
          )}

          {/* Input field (항상 렌더링, 로딩 점이 표시될 때는 텍스트 색상을 투명하게) */}
          <input
            type={isPassword && !showPassword ? 'password' : 'text'}
            value={inputValue}
            onChange={handleChange}
            placeholder={placeholder}
            className={cn(
              "bg-transparent border-none outline-none grow"
            )}
            style={{
              height: '24px',
              fontSize: '16px',
              lineHeight: '24px',
              fontFamily: 'Pretendard',
              fontWeight: 400,
              color: shouldShowLoadingDots ? 'transparent' : textColor,
              width: shouldShowLoadingDots ? '86px' : 'auto',
              minWidth: 0,
            }}
            {...props}
          />

          {/* Eye icon (only when showIcon is true and password type) */}
          {showIcon && isPassword && (
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="w-4 h-4 flex-none flex items-center justify-center bg-transparent border-none cursor-pointer p-0 m-0"
              aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
              style={{ minWidth: '16px', minHeight: '16px' }}
            >
              <EyeIcon variant={showPassword ? 'open' : 'closed'} size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Error message */}
      {isError && errorMessage && (
        <div
          className="text-[14px] leading-[17px] font-normal text-[#FF5B56]"
          style={{ fontFamily: 'Pretendard' }}
        >
          {errorMessage}
        </div>
      )}
    </div>
  );
}

