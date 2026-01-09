'use client';

import React, { HTMLAttributes, useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Logo from './Logo';
import CTAButton from '@/components/ui/CTAButton';
import Link from 'next/link';
import { ROUTES } from '@/lib/constants';

interface GNBProps {
  size?: 'lg' | 'md' | 'sm' | 'xs';
  state?: 'default' | 'logged-in';
  variant?: 'desktop' | 'tablet' | 'mobile';
  onLoginClick?: () => void;
  onFavoriteClick?: () => void;
  onLogoutClick?: () => void;
  userEmail?: string;
  userName?: string;
  userProfileImage?: string;
className?: HTMLAttributes<HTMLElement>['className'];
}

export default function GNB({
  size = 'lg',
  state = 'default',
  variant = 'desktop',
  onLoginClick,
  onFavoriteClick,
  onLogoutClick,
  userEmail = 'Codeit@codeit.com',
  userName,
  userProfileImage,
  className = "",
  ...props
}: GNBProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const isLarge = size === 'lg';
  const isMedium = size === 'md';
  const isSmall = size === 'sm';
  const isXSmall = size === 'xs';
  const isLoggedIn = state === 'logged-in';
  const isTablet = variant === 'tablet';
  const isMobile = variant === 'mobile';

  // 외부 클릭 시 드롭다운 닫기
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  const handleProfileClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLogout = () => {
    setIsDropdownOpen(false);
    if (onLogoutClick) {
      onLogoutClick();
    }
  };

  // Size-specific styles
  let containerStyles: React.CSSProperties = {};
  let innerFrameStyles: React.CSSProperties = {};
  let rightFrameStyles: React.CSSProperties = {};
  let favoriteButtonStyles: React.CSSProperties = {};
  let accountStyles: React.CSSProperties = {};
  let accountTextStyles: React.CSSProperties = {};
  let logoStyles: React.CSSProperties = { width: '133px', height: '24px' };

  if (isMobile) {
    // Mobile version - 반응형
    if (isLoggedIn) {
      // Logged in state
      containerStyles = {
        width: '100%',
        height: '68px',
        padding: '18px 4% 17px'
      };
      innerFrameStyles = {
        width: '100%',
        height: '33px'
      };
      rightFrameStyles = {
        width: 'auto',
        height: '33px'
      };
      favoriteButtonStyles = {
        width: 'auto',
        minWidth: '61px',
        height: '33px',
        padding: '8px 6px'
      };
      accountStyles = {
        width: 'auto',
        height: '28px'
      };
    } else {
      // Default state
      containerStyles = {
        width: '100%',
        height: '63px',
        padding: '13px 4%'
      };
      innerFrameStyles = {
        width: '100%',
        height: '37px'
      };
    }
    logoStyles = {
      width: '88.67px',
      height: '16px'
    };
  } else if (isTablet) {
    if (isSmall) {
      // Small tablet version - 반응형
      containerStyles = {
        width: '100%',
        height: '102px',
        padding: '33px 4% 32px'
      };
      innerFrameStyles = {
        width: '100%',
        maxWidth: '704px',
        height: '37px'
      };
      rightFrameStyles = {
        width: 'auto',
        height: '37px'
      };
      favoriteButtonStyles = {
        width: 'auto',
        minWidth: '93px',
        height: '37px',
        padding: '10px 12px'
      };
      accountStyles = {
        width: 'auto',
        height: '28px'
      };
      accountTextStyles = {
        width: 'auto',
        height: '17px'
      };
    } else {
      // Medium tablet version - 반응형
      containerStyles = {
        width: '100%',
        height: '102px',
        padding: '33px 4% 32px'
      };
      innerFrameStyles = {
        width: '100%',
        maxWidth: '1040px',
        height: '37px'
      };
      rightFrameStyles = {
        width: 'auto',
        height: '37px'
      };
      favoriteButtonStyles = {
        width: 'auto',
        minWidth: '93px',
        height: '37px',
        padding: '10px 12px'
      };
      accountStyles = {
        width: 'auto',
        height: '28px'
      };
      accountTextStyles = {
        width: 'auto',
        height: '17px'
      };
    }
  } else {
    // Desktop version - 반응형
    containerStyles = {
      width: '100%',
      height: '93px',
      padding: isLoggedIn ? '33px 4% 32px' : '20px 4%'
    };
    innerFrameStyles = {
      width: '100%',
      maxWidth: '1520px',
      height: isLoggedIn ? '39px' : '53px'
    };
    logoStyles = {
      width: '133px',
      height: '24px'
    };
    if (isLoggedIn) {
      rightFrameStyles = {
        width: 'auto',
        height: '39px'
      };
      favoriteButtonStyles = {
        width: 'auto',
        minWidth: '76px',
        height: '39px',
        padding: '10px'
      };
      accountStyles = {
        width: 'auto',
        height: '28px'
      };
    }
  }

  return (
    <nav
      className={cn(
        'flex flex-col items-center w-full',
        'bg-[#F0F6FF]',
        className
      )}
      style={containerStyles}
      {...props}
    >
      {/* Frame 1237 */}
      <div
        className="flex flex-row justify-between items-center p-0 w-full max-w-[1520px] mx-auto px-4 md:px-[200px]"
        style={{
          height: innerFrameStyles.height
        }}
      >
        {/* Logo */}
        <div 
          className="flex items-center justify-center shrink-0" 
          style={logoStyles}
        >
          <Logo 
            width={logoStyles.width ? parseFloat(logoStyles.width as string) : 133} 
            height={logoStyles.height ? parseFloat(logoStyles.height as string) : 24} 
          />
        </div>

        {isLoggedIn ? (
          <div 
            className="flex flex-row justify-end items-center p-0 gap-6 shrink-0"
            style={{
              height: rightFrameStyles.height
            }}
          >
            {/* 즐겨찾기 버튼 */}
            <Link
              href={ROUTES.FAVORITE}
              onClick={onFavoriteClick}
              className={cn(
                'box-border flex flex-row items-center',
                'bg-[#E7EFFB] border border-point rounded',
                'text-black',
                'transition-opacity hover:opacity-90',
                'flex-none'
              )}
              style={{
                ...favoriteButtonStyles,
                gap: isMobile && isLoggedIn ? '6px' : isMobile ? '4px' : isTablet ? '6px' : '6px',
                padding: isMobile ? '8px 6px' : isTablet ? '10px 12px' : '10px'
              }}
            >
              {/* 모바일 로그인 상태에서는 ⭐ 아이콘 없음 */}
              {(isTablet || (isMobile && !isLoggedIn)) && (
                <span 
                  className="flex-none"
                  style={{ 
                    fontFamily: 'Pretendard',
                    fontSize: isMobile ? '12px' : '14px',
                    lineHeight: isMobile ? '14px' : '17px',
                    fontWeight: 400,
                    width: isMobile ? '12px' : '14px',
                    height: isMobile ? '14px' : '17px'
                  }}
                >
                  ⭐️
                </span>
              )}
              <span 
                className="flex-none"
                style={{ 
                  fontFamily: 'Pretendard',
                  fontSize: isMobile && isLoggedIn ? '14px' : isMobile ? '12px' : isTablet ? '14px' : '16px',
                  lineHeight: isMobile && isLoggedIn ? '17px' : isMobile ? '14px' : isTablet ? '17px' : '19px',
                  fontWeight: 400,
                  ...(isMobile && isLoggedIn ? { width: '49px', height: '17px' } : isMobile ? { width: '42px', height: '14px' } : isTablet ? { width: '49px', height: '17px' } : {})
                }}
              >
                즐겨찾기
              </span>
            </Link>

            {/* account */}
            <div 
              ref={dropdownRef}
              className="relative flex flex-row items-center p-0 gap-1.5 flex-none"
              style={accountStyles}
            >
              {/* profile img */}
              <button
                onClick={handleProfileClick}
                className="relative w-7 h-7 flex-none cursor-pointer hover:opacity-80 transition-opacity"
                aria-label="프로필 메뉴"
              >
                {userProfileImage ? (
                  <img
                    src={userProfileImage}
                    alt="프로필"
                    className="w-7 h-7 rounded-full"
                  />
                ) : (
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="14" cy="14" r="14" fill="#6D6AFE"/>
                    <path fillRule="evenodd" clipRule="evenodd" d="M14.0002 8.7002C12.8861 8.7002 11.983 9.60333 11.983 10.7174C11.983 11.8315 12.8861 12.7346 14.0002 12.7346C15.1142 12.7346 16.0174 11.8315 16.0174 10.7174C16.0174 9.60333 15.1142 8.7002 14.0002 8.7002ZM9.8335 18.1881C9.8335 18.4118 10.0149 18.5932 10.2386 18.5932H17.7617C17.9855 18.5932 18.1668 18.4118 18.1668 18.1881C18.1668 15.8869 16.3014 14.0214 14.0002 14.0214C11.699 14.0214 9.8335 15.8869 9.8335 18.1881Z" fill="currentColor" className="text-white"/>
                  </svg>
                )}
              </button>

              {/* 이메일 또는 이름 */}
              {/* Mobile과 Small 태블릿에서는 텍스트 숨김 */}
              {isMobile ? null : isSmall && isTablet ? (
                userName ? (
                  <span 
                    className="text-[14px] leading-[17px] font-normal text-[#373740] flex items-center flex-none"
                    style={{ 
                      fontFamily: 'Pretendard',
                      ...(accountTextStyles.width ? accountTextStyles : { width: '37px' })
                    }}
                  >
                    {userName}
                  </span>
                ) : null
              ) : (
                userName ? (
                  <span 
                    className="text-[14px] leading-[17px] font-normal text-[#373740] flex items-center flex-none"
                    style={{ 
                      fontFamily: 'Pretendard',
                      ...(accountTextStyles.width ? accountTextStyles : { width: '37px' })
                    }}
                  >
                    {userName}
                  </span>
                ) : (
                  <span 
                    className="text-[14px] leading-[17px] font-normal text-[#373740] flex items-center flex-none"
                    style={{ 
                      fontFamily: 'Pretendard',
                      ...(accountTextStyles ? accountTextStyles : { width: '124px' })
                    }}
                  >
                    {userEmail}
                  </span>
                )
              )}

              {/* 드롭다운 메뉴 */}
              {isDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 min-w-[120px] overflow-hidden">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-[#373740] hover:bg-gray-100 transition-colors"
                    style={{ fontFamily: 'Pretendard' }}
                  >
                    로그아웃
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          // CTA Button - Default state
          <div className="shrink-0">
            <CTAButton
              size={isMobile ? 'sm' : 'lg'}
              onClick={onLoginClick}
              className={cn(
                'flex-none',
                isMobile ? 'w-[80px] h-[37px]' : 'w-[128px] h-[53px]'
              )}
            >
              로그인
            </CTAButton>
          </div>
        )}
      </div>
    </nav>
  );
}

