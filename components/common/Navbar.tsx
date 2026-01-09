'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/lib/constants';
import Logo from './Logo';

interface NavbarProps {
  showAddButton?: boolean;
}

export default function Navbar({ showAddButton = false }: NavbarProps) {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();
  const isSharePage = pathname === ROUTES.SHARE;

  const handleAddLink = () => {
    if (isAuthenticated) {
      window.location.href = ROUTES.SHARE;
    } else {
      window.location.href = `${ROUTES.LOGIN}?redirect=${encodeURIComponent(ROUTES.SHARE)}`;
    }
  };

  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo />
          
          <div className="flex items-center gap-4">
            {showAddButton && (
              <button 
                onClick={handleAddLink}
                className="px-4 py-2 bg-point text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                링크 추가하기
              </button>
            )}
            
            {isAuthenticated ? (
              <>
                {/* 로그인 상태: 즐겨찾기 버튼과 사용자 이름 표시 */}
                <Link href={ROUTES.FAVORITE}>
                  <button className="px-4 py-2 text-black rounded-lg font-medium hover:bg-gray-100 transition-colors">
                    즐겨찾기
                  </button>
                </Link>
                <span className="text-sm text-black font-medium">
                  {user?.name && user.name.trim() ? user.name : (user?.email || '사용자')}
                </span>
                <button 
                  onClick={logout}
                  className="px-3 py-1.5 text-black rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
                >
                  로그아웃
                </button>
              </>
            ) : (
              <Link href={ROUTES.LOGIN}>
                <button className="px-4 py-2 bg-point text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
                  로그인
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

