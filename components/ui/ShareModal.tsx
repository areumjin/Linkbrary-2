'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface ShareModalProps {
  title?: string;
  folderName?: string;
  onKakaoClick?: () => void;
  onFacebookClick?: () => void;
  onLinkClick?: () => void;
  onClose?: () => void;
  className?: string;
}

export default function ShareModal({
  title = '폴더 공유',
  folderName = '폴더명',
  onKakaoClick,
  onFacebookClick,
  onLinkClick,
  onClose,
  className,
}: ShareModalProps) {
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
          'w-[360px] h-[209px] p-8 px-10 gap-6',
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

      {/* Frame 1039 - 제목, 설명, 아이콘 박스 */}
      <div className="flex flex-col justify-end items-center w-[280px] h-[54px] gap-2 flex-none">
        {/* 제목 */}
        <h2 className="flex-none font-bold text-xl leading-6 text-[#373740] w-[74px] h-6">
          {title}
        </h2>

        {/* 설명 */}
        <p className="flex-none text-center text-sm leading-[22px] font-normal text-[#9FA6B2] h-[22px]">
          {folderName}
        </p>
      </div>

      {/* Icons box */}
      <div className="flex flex-row items-start w-[212px] h-[67px] gap-8 flex-none">
        {/* 카카오톡 */}
        <div
          className="flex flex-col justify-end items-center w-12 h-[67px] gap-2.5 flex-none cursor-pointer"
          onClick={onKakaoClick}
        >
          <div className="w-[42px] h-[42px] flex-none flex items-center justify-center text-black">
            <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="42" height="42" rx="21" fill="#FEE500"/>
              <g clipPath="url(#clip0_9003_3759)">
                <path opacity="0.902" fillRule="evenodd" clipRule="evenodd" d="M21 12.9443C16.29 12.9443 12 16.7303 12 19.9333C12 22.3333 13.558 24.4503 15.931 25.7083L14.933 29.3743C14.844 29.6993 15.213 29.9573 15.496 29.7703L19.873 26.8653C20.242 26.9013 20.618 26.9223 21 26.9223C25.97 26.9223 30 23.7933 30 19.9333C30 16.7303 25.97 12.9443 21 12.9443Z" fill="currentColor"/>
              </g>
              <defs>
                <clipPath id="clip0_9003_3759">
                  <rect width="18" height="18" fill="white" transform="translate(12 12)"/>
                </clipPath>
              </defs>
            </svg>
          </div>
          <span className="flex-none text-center text-[13px] leading-[15px] font-normal text-gray-600 w-12 h-[15px]">
            카카오톡
          </span>
        </div>

        {/* 페이스북 */}
        <div
          className="flex flex-col justify-end items-center w-12 h-[67px] gap-2.5 flex-none cursor-pointer"
          onClick={onFacebookClick}
        >
          <div className="w-[42px] h-[42px] flex-none flex items-center justify-center text-white">
            <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="42" height="42" rx="21" fill="#1877F2"/>
              <g clipPath="url(#clip0_9003_3765)">
                <path d="M30 21C30 16.032 25.968 12 21 12C16.032 12 12 16.032 12 21C12 25.356 15.096 28.983 19.2 29.82V23.7H17.4V21H19.2V18.75C19.2 17.013 20.613 15.6 22.35 15.6H24.6V18.3H22.8C22.305 18.3 21.9 18.705 21.9 19.2V21H24.6V23.7H21.9V29.955C26.445 29.505 30 25.671 30 21Z" fill="currentColor"/>
              </g>
              <defs>
                <clipPath id="clip0_9003_3765">
                  <rect width="18" height="18" fill="white" transform="translate(12 12)"/>
                </clipPath>
              </defs>
            </svg>
          </div>
          <span className="flex-none text-center text-[13px] leading-[15px] font-normal text-gray-600 w-12 h-[15px]">
            페이스북
          </span>
        </div>

        {/* 링크 복사 */}
        <div
          className="flex flex-col justify-end items-center w-[52px] h-[67px] gap-2.5 flex-none cursor-pointer"
          onClick={onLinkClick}
        >
          <div className="w-[42px] h-[42px] flex-none flex items-center justify-center text-point">
            <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="42" height="42" rx="21" fill="#9D9D9D" fillOpacity="0.04"/>
              <g clipPath="url(#clip0_9003_3771)">
                <path fillRule="evenodd" clipRule="evenodd" d="M21.5815 14.063C22.4302 13.2433 23.5669 12.7897 24.7468 12.8C25.9267 12.8102 27.0554 13.2835 27.8897 14.1178C28.724 14.9522 29.1973 16.0808 29.2075 17.2607C29.2178 18.4406 28.7642 19.5773 27.9445 20.426L27.9354 20.4353L25.6855 22.6852C25.2293 23.1416 24.6803 23.4945 24.0757 23.72C23.4711 23.9455 22.8251 24.0384 22.1815 23.9923C21.5378 23.9462 20.9116 23.7622 20.3454 23.4529C19.7791 23.1435 19.286 22.7159 18.8995 22.1992C18.6514 21.8675 18.7191 21.3975 19.0508 21.1494C19.3825 20.9013 19.8525 20.9691 20.1006 21.3007C20.3583 21.6452 20.687 21.9303 21.0645 22.1365C21.4421 22.3428 21.8595 22.4654 22.2886 22.4961C22.7177 22.5269 23.1484 22.465 23.5514 22.3146C23.9545 22.1643 24.3205 21.929 24.6246 21.6247L24.6247 21.6246L26.8699 19.3795C27.4136 18.8142 27.7144 18.0583 27.7076 17.2737C27.7008 16.4871 27.3853 15.7347 26.829 15.1785C26.2728 14.6223 25.5204 14.3068 24.7338 14.2999C23.9489 14.2931 23.1927 14.5942 22.6273 15.1384L21.3413 16.4168C21.0476 16.7089 20.5727 16.7075 20.2807 16.4138C19.9886 16.12 19.99 15.6451 20.2838 15.3531L21.5738 14.0706L21.5815 14.063Z" fill="currentColor"/>
                <path fillRule="evenodd" clipRule="evenodd" d="M17.924 18.2799C18.5286 18.0544 19.1746 17.9615 19.8182 18.0076C20.4619 18.0537 21.0881 18.2377 21.6543 18.547C22.2206 18.8564 22.7137 19.284 23.1002 19.8007C23.3483 20.1324 23.2806 20.6024 22.9489 20.8505C22.6172 21.0986 22.1472 21.0308 21.8991 20.6992C21.6414 20.3547 21.3127 20.0696 20.9352 19.8634C20.5576 19.6571 20.1402 19.5345 19.7111 19.5038C19.282 19.473 18.8513 19.5349 18.4483 19.6853C18.0452 19.8356 17.6792 20.0709 17.3751 20.3752L15.1299 22.6204C14.5861 23.1857 14.2853 23.9416 14.2921 24.7262C14.2989 25.5128 14.6144 26.2652 15.1707 26.8214C15.7269 27.3776 16.4793 27.6931 17.2659 27.7C18.0505 27.7068 18.8064 27.406 19.3717 26.8622L20.6493 25.5846C20.9422 25.2917 21.4171 25.2917 21.71 25.5846C22.0029 25.8775 22.0029 26.3524 21.71 26.6453L20.4275 27.9278L20.4182 27.9369C19.5695 28.7566 18.4328 29.2102 17.2529 29.1999C16.073 29.1897 14.9443 28.7164 14.11 27.8821C13.2757 27.0477 12.8024 25.9191 12.7922 24.7392C12.7819 23.5593 13.2355 22.4226 14.0552 21.5739L14.0643 21.5646L16.3142 19.3147C16.3142 19.3147 16.3143 19.3147 16.3142 19.3147C16.7704 18.8584 17.3195 18.5054 17.924 18.2799Z" fill="currentColor"/>
              </g>
              <defs>
                <clipPath id="clip0_9003_3771">
                  <rect width="18" height="18" fill="white" transform="translate(12 12)"/>
                </clipPath>
              </defs>
            </svg>
          </div>
          <span className="flex-none text-center text-[13px] leading-[15px] font-normal text-gray-600 w-[52px] h-[15px]">
            링크 복사
          </span>
        </div>
      </div>
    </div>
    </div>
  );
}

