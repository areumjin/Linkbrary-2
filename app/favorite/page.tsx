'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AiFillStar } from 'react-icons/ai';
import type { Link } from '@/types';
import { ROUTES } from '@/lib/constants';
import { useAuth } from '@/hooks/useAuth';
import { apiClient } from '@/lib/api/client';
import Navbar from '@/components/common/Navbar';

export default function FavoritePage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const [favoriteLinks, setFavoriteLinks] = useState<Link[]>([]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push(ROUTES.LOGIN);
      return;
    }
    if (isAuthenticated) {
      loadFavoriteLinks();
    }
  }, [isAuthenticated, isLoading, router]);

  const loadFavoriteLinks = async () => {
    try {
      const response = await apiClient.getFavoriteLinks();
      setFavoriteLinks(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error('Failed to load favorite links:', error);
    }
  };

  if (isLoading || !isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-black mb-2">
            즐겨찾기
          </h1>
          <p className="text-gray-500">
            즐겨찾기한 링크들을 모아보세요
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteLinks.map((link) => (
            <div
              key={link.id}
              className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              {link.imageSource && (
                <img
                  src={link.imageSource}
                  alt={link.title || 'Link image'}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-black line-clamp-2">
                    {link.title || '제목 없음'}
                  </h3>
                  <AiFillStar className="w-5 h-5 text-yellow-500 shrink-0 ml-2" />
                </div>
                {link.description && (
                  <p className="text-sm text-gray-500 mb-2 line-clamp-2">
                    {link.description}
                  </p>
                )}
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-point hover:underline block mb-2 truncate"
                >
                  {link.url}
                </a>
                <span className="text-xs text-gray-500">
                  {new Date(link.createdAt).toLocaleDateString('ko-KR')}
                </span>
              </div>
            </div>
          ))}
        </div>

        {favoriteLinks.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            즐겨찾기한 링크가 없습니다.
          </div>
        )}
      </main>
    </div>
  );
}

