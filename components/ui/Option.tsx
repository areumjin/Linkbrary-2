import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface OptionButtonProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  className?: string;
  width?: number;
}

function OptionButton({ icon, label, onClick, className, width }: OptionButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-row items-center flex-none',
        'text-[14px] leading-[17px] font-semibold text-[#9FA6B2]',
        'hover:opacity-90 transition-opacity',
        'focus:outline-none',
        className
      )}
      style={{
        gap: '4px',
        width: width ? `${width}px` : 'auto',
        height: '18px',
      }}
    >
      <div className="w-[18px] h-[18px] shrink-0 flex items-center justify-center">
        {icon}
      </div>
      <span style={{
        fontFamily: 'Pretendard',
        fontSize: '14px',
        lineHeight: '17px',
        fontWeight: 600,
        color: '#9FA6B2',
      }}>{label}</span>
    </button>
  );
}

interface OptionProps {
  onShare?: () => void;
  onRename?: () => void;
  onDelete?: () => void;
  className?: string;
}

export default function Option({
  onShare,
  onRename,
  onDelete,
  className,
}: OptionProps) {
  const shareIcon = (
    <Image
      src="/share.svg"
      alt="share icon"
      width={18}
      height={18}
      style={{ width: '18px', height: '18px' }}
    />
  );

  const renameIcon = (
    <Image
      src="/pen.svg"
      alt="rename icon"
      width={18}
      height={18}
      style={{ width: '18px', height: '18px' }}
    />
  );

  const deleteIcon = (
    <Image
      src="/delete.svg"
      alt="delete icon"
      width={18}
      height={18}
      style={{ width: '18px', height: '18px' }}
    />
  );

  return (
    <div 
      className={cn('flex flex-row items-start flex-none', className)}
      style={{
        gap: '12px',
        width: '192px',
        height: '18px',
      }}
    >
      {onShare ? (
        <OptionButton
          icon={shareIcon}
          label="공유"
          onClick={onShare}
          width={47}
        />
      ) : null}
      {onRename ? (
        <OptionButton
          icon={renameIcon}
          label="이름 변경"
          onClick={onRename}
          width={74}
        />
      ) : null}
      {onDelete ? (
        <OptionButton
          icon={deleteIcon}
          label="삭제"
          onClick={onDelete}
          width={47}
        />
      ) : null}
    </div>
  );
}

