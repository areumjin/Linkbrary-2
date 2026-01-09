'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import Star from './Star';
import SelectMenu from './SelectMenu';
import Logo from '@/components/common/Logo';

interface CardProps {
  size?: 'lg' | 'sm';
  state?: 'default' | 'favorite' | 'drag' | 'hover' | 'no-image' | 'static';
  imageUrl?: string;
  title?: string;
  description?: string;
  date?: string;
  timeAgo?: string;
  isFavorite?: boolean;
  onFavoriteClick?: () => void;
  onKebabClick?: () => void;
  kebabMenuOpen?: boolean;
  onKebabMenuClick?: (item: { label: string; value: string }) => void;
  kebabMenuItems?: Array<{ label: string; value: string }>;
  className?: string;
}

export default function Card({
  size = 'lg',
  state = 'default',
  imageUrl,
  title = 'Lorem ipsum dolor sit amet consectetur. Metus amet habitant nunc consequat. Tldkd',
  description,
  date = '2023. 3. 15',
  timeAgo = '10 minutes ago',
  isFavorite = false,
  onFavoriteClick,
  onKebabClick,
  kebabMenuOpen = false,
  onKebabMenuClick,
  kebabMenuItems,
  className,
}: CardProps) {
  const [showMenu, setShowMenu] = useState(false);

  const isLarge = size === 'lg';
  const isFavoriteState = state === 'favorite' || isFavorite;
  const isDragState = state === 'drag';
  const isHoverState = state === 'hover';
  const isNoImageState = state === 'no-image';
  const isStaticState = state === 'static';

  // Kebab menu icon
  const kebabIcon = (
    <button
      onClick={(e) => {
        e.stopPropagation();
        if (kebabMenuOpen === undefined) {
          setShowMenu(!showMenu);
        }
        if (onKebabClick) onKebabClick();
      }}
      className="relative w-[21px] h-[17px] flex-none"
      aria-label="메뉴"
    >
      <div className="absolute w-[3px] h-[3px] left-[2px] top-[7px] bg-[#333236] rounded-full" />
      <div className="absolute w-[3px] h-[3px] left-[9px] top-[7px] bg-[#333236] rounded-full" />
      <div className="absolute w-[3px] h-[3px] left-[16px] top-[7px] bg-[#333236] rounded-full" />
    </button>
  );

  const selectMenuItems = kebabMenuItems || [
    { label: '아이템 1', value: 'item1' },
    { label: '아이템 3', value: 'item3' },
  ];
  
  const isMenuOpen = kebabMenuOpen !== undefined ? kebabMenuOpen : showMenu;

  const cardWidth = isLarge ? '340px' : '340px'; // sm 사이즈는 나중에 정의
  const cardHeight = isLarge ? '334px' : '334px';
  const imageHeight = isLarge ? '200px' : '200px';
  const infoHeight = isLarge ? '135px' : '135px';

  return (
    <div
      className={cn(
        'relative flex flex-col',
        'bg-white rounded-[15px]',
        isDragState
          ? 'filter drop-shadow-[0px_5px_40px_rgba(0,0,0,0.16)] border-2 border-point'
          : 'filter drop-shadow-[0px_5px_25px_rgba(0,0,0,0.08)]',
        className
      )}
      style={{
        width: cardWidth,
        height: cardHeight,
      }}
    >
      {/* 이미지 영역 */}
      <div
        className="relative w-full rounded-t-[15px] overflow-hidden"
        style={{ height: imageHeight }}
      >
        {imageUrl && !isNoImageState ? (
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-[#DDDFFF] relative">
            {isNoImageState ? (
              <>
                {/* 로고 (no-image 상태일 때) */}
                <div
                  className="absolute flex items-center justify-center"
                  style={{
                    width: '133px',
                    height: '24px',
                    left: '103px',
                    top: '88px',
                    opacity: 0.2,
                  }}
                >
                  <Logo width={133} height={24} />
                </div>
              </>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-[66px] h-[66px] bg-[#D9D9D9] rounded" />
              </div>
            )}
          </div>
        )}

        {/* Star 버튼 (우측 상단) */}
        {!isStaticState && (
          <div className="absolute top-[15px] right-[15px]">
            <Star
              variant={isFavorite ? 'filled' : 'default'}
              size={34}
              onClick={() => {
                if (onFavoriteClick) onFavoriteClick();
              }}
            />
          </div>
        )}
      </div>

      {/* 정보 영역 */}
      <div
        className={cn(
          'flex flex-col items-start p-0 gap-[10px]',
          'rounded-b-[15px]',
          'flex-none'
        )}
        style={{
          padding: '15px 20px',
          height: infoHeight,
          backgroundColor: isHoverState ? '#F0F6FF' : '#FFFFFF',
        }}
      >
        {/* Frame 2608803 - 시간 정보와 kebab 메뉴 */}
        <div className="flex flex-row justify-between items-start p-0 gap-2 w-[300px] h-[17px] flex-none relative">
          {/* 시간 정보 */}
          <span
            className="flex-none"
            style={{
              fontFamily: 'Pretendard',
              fontSize: '13px',
              lineHeight: '16px',
              fontWeight: 400,
              color: '#666666',
              width: '88px',
              height: '16px',
            }}
          >
            {timeAgo}
          </span>

          {/* Kebab 메뉴 */}
          {!isStaticState && (
            <div className="relative flex-none">
              {kebabIcon}
              {isMenuOpen && (
              <div className="absolute left-[-106px] top-[17px] z-10" data-menu>
                <div className="flex flex-col items-start p-2 gap-0.5 bg-white rounded-lg shadow-[0px_2px_8px_rgba(51,50,54,0.1)] w-[116px]">
                  {selectMenuItems.map((item, index) => {
                    const isSelected = isFavoriteState && item.value === 'item3';
                    return (
                      <button
                        key={item.value}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onKebabMenuClick) {
                            onKebabMenuClick(item);
                          }
                          if (kebabMenuOpen === undefined) {
                            setShowMenu(false);
                          }
                        }}
                        className={cn(
                          'flex flex-row justify-center items-center',
                          'px-3 py-[7px] gap-2.5',
                          'w-[100px] h-[32px]',
                          'text-[14px] leading-[17px] font-normal',
                          'focus:outline-none',
                          isSelected
                            ? 'bg-[#F8ECFF] text-[#6500C2] rounded-md'
                            : 'text-[#333236] hover:bg-gray-100'
                        )}
                        style={{
                          fontFamily: index === 0 ? "'Spoqa Han Sans Neo'" : 'Pretendard',
                          letterSpacing: '-0.2px',
                        }}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              )}
            </div>
          )}
        </div>

        {/* 본문 텍스트 */}
        <div
          className="flex-none self-stretch overflow-hidden"
          style={{
            width: '300px',
            height: '49px',
            fontFamily: 'Pretendard',
            fontSize: '16px',
            lineHeight: '24px',
            fontWeight: 400,
            color: '#000000',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            textOverflow: 'ellipsis',
          }}
        >
          {title}
        </div>

        {/* 날짜 */}
        <div
          className="flex-none self-stretch"
          style={{
            width: '300px',
            height: '19px',
            fontFamily: 'Pretendard',
            fontSize: '14px',
            lineHeight: '17px',
            fontWeight: 400,
            color: '#333333',
          }}
        >
          {date}
        </div>
      </div>
    </div>
  );
}

