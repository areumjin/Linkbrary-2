'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ROUTES } from '@/lib/constants';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaYoutube, 
  FaInstagram 
} from 'react-icons/fa';

interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  size?: 'lg' | 'sm';
}

export default function Footer({
  size = 'lg',
  className,
  ...props
}: FooterProps) {
  return (
    <footer
      className={cn(
        'flex flex-col items-center w-full',
        'filter drop-shadow-[0px_0px_16px_rgba(0,0,0,0.02)] rounded-[30px]',
        className
      )}
      {...props}
    >
      {/* 120px 상단 여백 - contents-05와 검은색 영역 사이 (PC/태블릿만) */}
      <div className="hidden md:block w-full h-[120px] flex-none" />
      
      {/* 40px 상단 여백 - 모바일 */}
      <div className="md:hidden w-full h-[40px] flex-none" />
      
      {/* Frame 2608782 - 검은색 영역 */}
      <div 
        className="w-full bg-[#111322] flex flex-col justify-start"
        style={{ backgroundColor: '#111322' }}
      >
        {/* 반응형 패딩 적용 */}
        <div 
          className="footer-content-padding footer-padding-top w-full box-border flex md:block flex-col items-center"
          style={{
            paddingBottom: '64px',
            minHeight: '160px',
          }}
        >
          {/* 모바일 전용 레이아웃 */}
          {/* Frame 2608745 - 모바일 내부 콘텐츠 컨테이너 */}
          {/* width: 326px, height: 96px, gap: 140px, flex-direction: row */}
          <div className="md:hidden flex flex-row justify-between items-start h-[96px] w-full" style={{ maxWidth: 'min(325px, calc(100% - 64px))', gap: 'clamp(20px, 10vw, 140px)' }}>
              {/* Frame 2608806 - 세로 배치 컨테이너 (order: 1) */}
              <div className="flex flex-col items-start gap-[60px] w-[181.11px] h-[96px] shrink-0">
                {/* Frame 2 - Privacy Policy, FAQ (order: 0) */}
                <div className="flex flex-row items-start gap-[30px] w-[181.11px] h-[18px]">
                  <Link
                    href={ROUTES.PRIVACY}
                    className="w-[100px] h-[18px] text-[16px] leading-[18px] font-normal text-[#CFCFCF] transition-opacity hover:opacity-80"
                    style={{ fontFamily: 'Arial' }}
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href={ROUTES.FAQ}
                    className="w-[33px] h-[18px] text-[16px] leading-[18px] font-normal text-[#CFCFCF] transition-opacity hover:opacity-80"
                    style={{ fontFamily: 'Arial' }}
                  >
                    FAQ
                  </Link>
                </div>

                {/* Frame 2608750 - ©codeit - 2026 (order: 1) */}
                <div className="flex flex-col items-start gap-6 w-[105px] h-[18px]">
                  <span
                    className="text-[16px] leading-[18px] font-normal text-[#676767] text-center w-full"
                    style={{ fontFamily: 'Arial' }}
                  >
                    ©codeit - 2026
                  </span>
                </div>
              </div>

              {/* Frame 2608749 - Social Media Icons (order: 2) */}
              <div className="flex flex-row items-start gap-3 w-[116px] h-5 shrink-0">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-5 h-5 transition-opacity hover:opacity-80"
                  aria-label="Facebook"
                >
                  <FaFacebookF className="w-5 h-5 text-white" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-5 h-5 transition-opacity hover:opacity-80"
                  aria-label="Twitter"
                >
                  <FaTwitter className="w-5 h-5 text-white" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-5 h-5 transition-opacity hover:opacity-80"
                  aria-label="YouTube"
                >
                  <FaYoutube className="w-5 h-5 text-white" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-5 h-5 transition-opacity hover:opacity-80"
                  aria-label="Instagram"
                >
                  <FaInstagram className="w-5 h-5 text-white" />
                </a>
              </div>
            </div>

          {/* 태블릿 레이아웃 */}
          <div className="hidden md:flex lg:hidden flex-row justify-between items-start h-[20px] w-full" style={{ gap: 'clamp(40px, 12vw, 140px)' }}>
            {/* Frame 2608750 - ©codeit - 2026 (order: 0) */}
            <div className="flex flex-col items-start gap-6 w-[105px] h-[18px] shrink-0">
              <span
                className="text-[16px] leading-[18px] font-normal text-[#676767] text-center w-full"
                style={{ fontFamily: 'Arial' }}
              >
                ©codeit - 2026
              </span>
            </div>

            {/* Frame 2 - Privacy Policy, FAQ (order: 2) */}
            <div className="flex flex-row items-start gap-[30px] w-[181.11px] h-[18px] shrink-0">
              <Link
                href={ROUTES.PRIVACY}
                className="w-[100px] h-[18px] text-[16px] leading-[18px] font-normal text-[#CFCFCF] transition-opacity hover:opacity-80"
                style={{ fontFamily: 'Arial' }}
              >
                Privacy Policy
              </Link>
              <Link
                href={ROUTES.FAQ}
                className="w-[33px] h-[18px] text-[16px] leading-[18px] font-normal text-[#CFCFCF] transition-opacity hover:opacity-80"
                style={{ fontFamily: 'Arial' }}
              >
                FAQ
              </Link>
            </div>

            {/* Frame 2608749 - Social Media Icons (order: 3) */}
            <div className="flex flex-row items-start gap-3 w-[116px] h-5 shrink-0">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-5 h-5 transition-opacity hover:opacity-80"
                aria-label="Facebook"
              >
                <FaFacebookF className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-5 h-5 transition-opacity hover:opacity-80"
                aria-label="Twitter"
              >
                <FaTwitter className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-5 h-5 transition-opacity hover:opacity-80"
                aria-label="YouTube"
              >
                <FaYoutube className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-5 h-5 transition-opacity hover:opacity-80"
                aria-label="Instagram"
              >
                <FaInstagram className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* PC 레이아웃 */}
          {/* Frame 2608745 - 내부 콘텐츠 컨테이너 (데스크톱) */}
          {/* width: 1712px, height: 20px, gap: 140px, justify-content: space-between */}
          <div className="hidden lg:flex flex-row justify-between items-start gap-[140px] h-[20px]">
          {/* Frame 2608750 - ©codeit - 2026 (order: 0) */}
          <div className="flex flex-col items-start gap-6 w-[105px] h-[18px] shrink-0">
            <span
              className="text-[16px] leading-[18px] font-normal text-[#676767] text-center w-full"
              style={{ fontFamily: 'Arial' }}
            >
              ©codeit - 2026
            </span>
          </div>

          {/* Frame 2 - Privacy Policy, FAQ (order: 2) */}
          <div className="flex flex-row items-start gap-[30px] w-[181.11px] h-[18px] shrink-0">
            <Link
              href={ROUTES.PRIVACY}
              className="w-[100px] h-[18px] text-[16px] leading-[18px] font-normal text-[#CFCFCF] transition-opacity hover:opacity-80"
              style={{ fontFamily: 'Arial' }}
            >
              Privacy Policy
            </Link>
            <Link
              href={ROUTES.FAQ}
              className="w-[33px] h-[18px] text-[16px] leading-[18px] font-normal text-[#CFCFCF] transition-opacity hover:opacity-80"
              style={{ fontFamily: 'Arial' }}
            >
              FAQ
            </Link>
          </div>

          {/* Frame 2608749 - Social Media Icons (order: 3) */}
          <div className="flex flex-row items-start gap-3 w-[116px] h-5 shrink-0">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 transition-opacity hover:opacity-80"
              aria-label="Facebook"
            >
              <FaFacebookF className="w-5 h-5 text-white" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 transition-opacity hover:opacity-80"
              aria-label="Twitter"
            >
              <FaTwitter className="w-5 h-5 text-white" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 transition-opacity hover:opacity-80"
              aria-label="YouTube"
            >
              <FaYoutube className="w-5 h-5 text-white" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 transition-opacity hover:opacity-80"
              aria-label="Instagram"
            >
              <FaInstagram className="w-5 h-5 text-white" />
            </a>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
}
