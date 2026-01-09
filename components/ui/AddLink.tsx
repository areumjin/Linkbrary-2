import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import CTAButton from './CTAButton';

interface AddLinkProps extends Omit<React.HTMLAttributes<HTMLFormElement>, 'onSubmit' | 'onChange'> {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSubmit?: (e: React.FormEvent) => void;
  onAdd?: () => void;
  size?: 'lg' | 'sm';
  disabled?: boolean;
}

export default function AddLink({
  placeholder = '링크를 추가해 보세요',
  value = '',
  onChange,
  onSubmit,
  onAdd,
  size = 'lg',
  disabled = false,
  className,
  ...props
}: AddLinkProps) {
  const isSmall = size === 'sm';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(e);
    } else if (onAdd) {
      onAdd();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'box-border flex flex-col items-start flex-none',
        'bg-white border border-[#6D6AFE] rounded-[15px]',
        className
      )}
      style={{
        width: isSmall ? '325px' : '800px',
        height: isSmall ? '53px' : '69px',
        padding: '16px 20px',
        gap: '8px',
      }}
      {...props}
    >
      {/* Frame 2608799 */}
      <div 
        className="flex flex-row justify-between items-center flex-none self-stretch"
        style={{
          width: isSmall ? '305px' : '760px',
          height: '37px',
          gap: '8px',
          padding: '0px',
        }}
      >
        {/* Frame 2608800 - 왼쪽: 아이콘 + 입력 필드 */}
        <div 
          className="flex flex-row items-center flex-none"
          style={{
            height: isSmall ? '17px' : '24px',
            gap: '12px',
            padding: '0px',
            minWidth: isSmall ? '140px' : '165px',
          }}
        >
          {/* link icon */}
          <div 
            className="flex-none flex items-center justify-center"
            style={{
              width: '20px',
              height: '20px',
            }}
          >
            <Image
              src="/link.svg"
              alt="link icon"
              width={20}
              height={20}
              style={{ width: '20px', height: '20px' }}
            />
          </div>
          
          {/* 링크 입력 필드 */}
          <input
            type="text"
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            className="bg-transparent border-none outline-none flex items-center grow placeholder:text-[#9FA6B2]"
            style={{
              fontFamily: 'Pretendard',
              height: isSmall ? '17px' : '24px',
              fontSize: '16px',
              lineHeight: '24px',
              fontWeight: 400,
              color: value ? '#373740' : '#9FA6B2',
              minWidth: isSmall ? '108px' : '133px',
            }}
          />
        </div>

        {/* CTA Button - 80px x 37px */}
        <button
          type="submit"
          disabled={disabled}
          className="flex flex-row justify-center items-center flex-none hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            width: '80px',
            height: '37px',
            padding: '10px 16px',
            gap: '10px',
            background: 'linear-gradient(90.99deg, #6D6AFE 0.12%, #6AE3FE 101.84%)',
            borderRadius: '8px',
          }}
        >
          <span
            className="flex items-center flex-none"
            style={{
              fontFamily: 'Pretendard',
              width: '49px',
              height: '17px',
              fontSize: '14px',
              lineHeight: '17px',
              fontWeight: 600,
              color: '#F5F5F5',
            }}
          >
            추가하기
          </span>
        </button>
      </div>
    </form>
  );
}

