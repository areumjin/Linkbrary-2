'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import type { Link } from '@/types';
import { ROUTES } from '@/lib/constants';
import { useAuth } from '@/hooks/useAuth';
import { apiClient } from '@/lib/api/client';
import GNB from '@/components/common/GNB';
import Footer from '@/components/common/Footer';
import Card from '@/components/ui/Card';
import EditModal from '@/components/ui/EditModal';
import DeleteModal from '@/components/ui/DeleteModal';
import Pagination from '@/components/ui/Pagination';

function FavoritePageContent() {
  const router = useRouter();
  const { isAuthenticated, user, isLoading, logout } = useAuth();
  const [links, setLinks] = useState<Link[]>([]);
  const [editingLink, setEditingLink] = useState<number | null>(null);
  const [linkMenuOpen, setLinkMenuOpen] = useState<number | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentLink, setCurrentLink] = useState<Link | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // 외부 클릭 시 메뉴 닫기
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('[data-menu]')) {
        setLinkMenuOpen(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push(ROUTES.LOGIN);
      return;
    }
    if (!isLoading) {
      setCurrentPage(1);
      loadData();
    }
  }, [isAuthenticated, isLoading, router]);
  
  useEffect(() => {
    // 페이지 변경 시 데이터 다시 불러오기
    if (!isLoading) {
      loadData();
    }
  }, [currentPage]);

  const loadData = async () => {
    try {
      const pageSize = 10; // 페이지당 링크 개수
      const linksRes = await apiClient.getFavoriteLinks({ 
        page: currentPage, 
        pageSize
      });
      
      // API 응답 구조: { data: { totalCount, list: [...] } } 또는 { data: [...] }
      let linksData: Link[] = [];
      let total = 0;
      if (linksRes?.data) {
        let rawLinks: any[] = [];
        const responseData = linksRes.data as any;
        if (Array.isArray(responseData)) {
          rawLinks = responseData;
          total = responseData.length;
        } else if (responseData && typeof responseData === 'object' && 'list' in responseData && Array.isArray(responseData.list)) {
          // 응답이 { totalCount, list: [...] } 형태인 경우
          rawLinks = responseData.list;
          total = responseData.totalCount || 0;
        } else {
          // 단일 링크 객체인 경우
          rawLinks = [responseData];
          total = 1;
        }
        
        // API 응답의 favorite 필드를 isFavorite로 변환
        linksData = rawLinks.map((link: any) => ({
          ...link,
          isFavorite: link.favorite !== undefined ? link.favorite : link.isFavorite !== undefined ? link.isFavorite : true, // 즐겨찾기 페이지이므로 기본값 true
        }));
      }
      
      setLinks(linksData);
      setTotalCount(total);
    } catch (error: any) {
      console.error('Failed to load favorite links:', error);
      // 401 에러인 경우 로그아웃 처리
      if (error?.statusCode === 401 || error?.status === 401) {
        console.log('401 Unauthorized - 로그아웃 처리');
        logout();
        router.push(ROUTES.LOGIN);
      }
      setLinks([]);
      setTotalCount(0);
    }
  };

  const handleFavoriteClick = () => {
    router.push(ROUTES.FAVORITE);
  };

  const handleToggleFavorite = async (linkId: number) => {
    try {
      const link = links.find(l => l.id === linkId);
      if (!link) return;
      
      // 현재 즐겨찾기 상태를 반대로 설정 (즐겨찾기 페이지이므로 항상 true에서 false로)
      await apiClient.toggleFavorite(linkId, false);
      // 성공하면 데이터 다시 불러오기
      loadData();
    } catch (error: any) {
      let errorMessage = '';
      if (typeof error === 'string') {
        errorMessage = error;
      } else if (error?.message) {
        errorMessage = error.message;
      } else if (error?.error?.message) {
        errorMessage = error.error.message;
      }
      
      if (errorMessage.includes('이미 즐겨찾기') || errorMessage.includes('already')) {
        loadData();
      } else {
        console.error('Failed to toggle favorite:', error);
        loadData();
      }
    }
  };

  const handleUpdateLink = async (linkId: number, url: string) => {
    try {
      await apiClient.updateLink(linkId, url);
      setShowEditModal(false);
      setCurrentLink(null);
      loadData();
    } catch (error) {
      console.error('Failed to update link:', error);
      alert('링크 수정에 실패했습니다.');
    }
  };

  const handleDeleteLink = async () => {
    if (!currentLink) return;
    try {
      await apiClient.deleteLink(currentLink.id);
      setShowDeleteModal(false);
      setCurrentLink(null);
      loadData();
    } catch (error) {
      console.error('Failed to delete link:', error);
      alert('링크 삭제에 실패했습니다.');
    }
  };

  const handleEditClick = (link: Link) => {
    setCurrentLink(link);
    setShowEditModal(true);
    setLinkMenuOpen(null);
  };

  const handleDeleteClick = (link: Link) => {
    setCurrentLink(link);
    setShowDeleteModal(true);
    setLinkMenuOpen(null);
  };


  if (isLoading || !isAuthenticated) {
    return null;
  }

  return (
    <div className="relative w-full min-h-screen bg-white overflow-x-hidden">
      {/* Contents */}
      <div className="flex flex-col items-center w-full" style={{ padding: '0px' }}>
        {/* top - GNB + 즐겨찾기 제목 섹션 */}
        <div className="w-full flex flex-col items-center bg-[#F0F6FF]">
          {/* GNB - 반응형 */}
          <div className="w-full flex-none">
            {/* PC (lg+) */}
            <div className="hidden lg:block">
              <GNB
                size="lg"
                state={isAuthenticated ? "logged-in" : "default"}
                variant="desktop"
                onFavoriteClick={handleFavoriteClick}
                onLogoutClick={logout}
                onLoginClick={() => router.push(ROUTES.LOGIN)}
                userName={user?.name && user.name.trim() ? user.name : undefined}
                userEmail={user?.email || undefined}
                userProfileImage={user?.imageSource || undefined}
              />
            </div>
            {/* 태블릿 (md) */}
            <div className="hidden md:block lg:hidden">
              <GNB
                size="md"
                state={isAuthenticated ? "logged-in" : "default"}
                variant="tablet"
                onFavoriteClick={handleFavoriteClick}
                onLogoutClick={logout}
                onLoginClick={() => router.push(ROUTES.LOGIN)}
                userName={user?.name && user.name.trim() ? user.name : undefined}
                userEmail={user?.email || undefined}
                userProfileImage={user?.imageSource || undefined}
              />
            </div>
            {/* 모바일 */}
            <div className="md:hidden">
              <GNB
                size="xs"
                state={isAuthenticated ? "logged-in" : "default"}
                variant="mobile"
                onFavoriteClick={handleFavoriteClick}
                onLogoutClick={logout}
                onLoginClick={() => router.push(ROUTES.LOGIN)}
                userName={user?.name && user.name.trim() ? user.name : undefined}
                userEmail={user?.email || undefined}
                userProfileImage={user?.imageSource || undefined}
              />
            </div>
          </div>

          {/* 즐겨찾기 제목 섹션 - 반응형 */}
          {/* PC (lg+) */}
          <div className="hidden lg:flex flex-col items-center bg-[#F0F6FF] w-full" style={{ paddingTop: '20px', paddingBottom: '60px', paddingLeft: '0px', paddingRight: '0px', gap: '20px' }}>
            <h1
              style={{
                fontFamily: 'Pretendard',
                fontStyle: 'normal',
                fontWeight: 600,
                fontSize: '40px',
                lineHeight: '48px',
                textAlign: 'center',
                width: '188px',
                height: '48px',
                color: '#000000',
              }}
            >
              <span style={{ whiteSpace: 'nowrap' }}>⭐️ 즐겨찾기</span>
            </h1>
          </div>
          {/* 태블릿 (md) */}
          <div className="hidden md:flex lg:hidden flex-col items-center bg-[#F0F6FF] w-full" style={{ paddingTop: '20px', paddingBottom: '60px', paddingLeft: '0px', paddingRight: '0px', gap: '20px' }}>
            <h1
              style={{
                fontFamily: 'Pretendard',
                fontStyle: 'normal',
                fontWeight: 600,
                fontSize: '40px',
                lineHeight: '48px',
                textAlign: 'center',
                width: '188px',
                height: '48px',
                color: '#000000',
              }}
            >
              <span style={{ whiteSpace: 'nowrap' }}>⭐️ 즐겨찾기</span>
            </h1>
          </div>
          {/* 모바일 */}
          <div className="md:hidden flex flex-col items-center bg-[#F0F6FF] w-full" style={{ paddingTop: '20px', paddingBottom: '60px', paddingLeft: '0px', paddingRight: '0px', gap: '20px' }}>
            <h1
              style={{
                fontFamily: 'Pretendard',
                fontStyle: 'normal',
                fontWeight: 600,
                fontSize: '32px',
                lineHeight: '38px',
                textAlign: 'center',
                width: 'auto',
                minWidth: '188px',
                height: '48px',
                color: '#000000',
              }}
            >
              <span style={{ whiteSpace: 'nowrap' }}>⭐️ 즐겨찾기</span>
            </h1>
          </div>
        </div>

        {/* 링크 카드 영역 - 반응형 */}
        <div className="flex flex-col items-center w-full px-4 md:px-6 lg:px-0" style={{ marginTop: '40px' }}>
          {/* PC (lg+) */}
          <div className="hidden lg:flex flex-col items-start w-full" style={{ width: '1060px', gap: '40px' }}>
            {/* 링크 카드 영역 */}
            <div className="flex flex-col items-center w-full" style={{ gap: '25px' }}>
              {links.length === 0 ? (
                <div className="text-center py-12 text-gray-500" style={{ width: '100%' }}>
                  즐겨찾기한 링크가 없습니다.
                </div>
              ) : (
                Array.from({ length: Math.ceil(links.length / 3) }).map((_, rowIndex) => (
                  <div key={rowIndex} className="flex flex-row items-start w-full" style={{ gap: '20px' }}>
                    {links.slice(rowIndex * 3, rowIndex * 3 + 3).map((link, linkIndex) => {
                      const getTimeAgo = (createdAt: string | undefined) => {
                        if (!createdAt) return '10 minutes ago';
                        const now = new Date();
                        const created = new Date(createdAt);
                        const diffInSeconds = Math.floor((now.getTime() - created.getTime()) / 1000);
                        const diffInMinutes = Math.floor(diffInSeconds / 60);
                        const diffInHours = Math.floor(diffInMinutes / 60);
                        const diffInDays = Math.floor(diffInHours / 24);
                        
                        if (diffInDays > 0) return `${diffInDays}일 전`;
                        if (diffInHours > 0) return `${diffInHours}시간 전`;
                        if (diffInMinutes > 0) return `${diffInMinutes}분 전`;
                        return '방금 전';
                      };
                      
                      const formatDate = (createdAt: string | undefined) => {
                        if (!createdAt) return '2023. 3. 15';
                        const date = new Date(createdAt);
                        return `${date.getFullYear()}. ${date.getMonth() + 1}. ${date.getDate()}`;
                      };
                      
                      return (
                        <Card
                          key={`${link.id}-${rowIndex}-${linkIndex}`}
                          size="lg"
                          state={link.imageSource ? 'default' : 'no-image'}
                          imageUrl={link.imageSource || undefined}
                          title={link.title || '제목 없음'}
                          timeAgo={getTimeAgo(link.createdAt)}
                          date={formatDate(link.createdAt)}
                          isFavorite={link.isFavorite || false}
                          onFavoriteClick={() => handleToggleFavorite(link.id)}
                          onKebabClick={() => setLinkMenuOpen(linkMenuOpen === link.id ? null : link.id)}
                          kebabMenuOpen={linkMenuOpen === link.id}
                          kebabMenuItems={[
                            { label: '수정', value: 'edit' },
                            { label: '삭제', value: 'delete' },
                          ]}
                          onKebabMenuClick={(item) => {
                            if (item.value === 'edit') {
                              handleEditClick(link);
                            } else if (item.value === 'delete') {
                              handleDeleteClick(link);
                            }
                          }}
                        />
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Pagination */}
            {totalCount > 0 && (
              <div className="flex justify-center w-full" style={{ marginTop: '40px' }}>
                <Pagination
                  currentPage={currentPage}
                  totalPages={Math.ceil(totalCount / 10)}
                  onPageChange={setCurrentPage}
                  size="lg"
                />
              </div>
            )}
          </div>

          {/* 태블릿 (md) */}
          <div className="hidden md:flex lg:hidden flex-col items-start w-full" style={{ maxWidth: '698px', gap: '32px' }}>
            {/* 링크 카드 영역 */}
            <div className="grid grid-cols-2 gap-4 w-full">
              {links.length === 0 ? (
                <div className="col-span-2 text-center py-12 text-gray-500">
                  즐겨찾기한 링크가 없습니다.
                </div>
              ) : (
                links.map((link) => {
                  const getTimeAgo = (createdAt: string | undefined) => {
                    if (!createdAt) return '10 minutes ago';
                    const now = new Date();
                    const created = new Date(createdAt);
                    const diffInSeconds = Math.floor((now.getTime() - created.getTime()) / 1000);
                    const diffInMinutes = Math.floor(diffInSeconds / 60);
                    const diffInHours = Math.floor(diffInMinutes / 60);
                    const diffInDays = Math.floor(diffInHours / 24);
                    
                    if (diffInDays > 0) return `${diffInDays}일 전`;
                    if (diffInHours > 0) return `${diffInHours}시간 전`;
                    if (diffInMinutes > 0) return `${diffInMinutes}분 전`;
                    return '방금 전';
                  };
                  
                  const formatDate = (createdAt: string | undefined) => {
                    if (!createdAt) return '2023. 3. 15';
                    const date = new Date(createdAt);
                    return `${date.getFullYear()}. ${date.getMonth() + 1}. ${date.getDate()}`;
                  };
                  
                  return (
                    <Card
                      key={link.id}
                      size="lg"
                      state={link.imageSource ? 'default' : 'no-image'}
                      imageUrl={link.imageSource || undefined}
                      title={link.title || '제목 없음'}
                      timeAgo={getTimeAgo(link.createdAt)}
                      date={formatDate(link.createdAt)}
                      isFavorite={link.isFavorite || false}
                      onFavoriteClick={() => handleToggleFavorite(link.id)}
                      onKebabClick={() => setLinkMenuOpen(linkMenuOpen === link.id ? null : link.id)}
                      kebabMenuOpen={linkMenuOpen === link.id}
                      kebabMenuItems={[
                        { label: '수정', value: 'edit' },
                        { label: '삭제', value: 'delete' },
                      ]}
                      onKebabMenuClick={(item) => {
                        if (item.value === 'edit') {
                          handleEditClick(link);
                        } else if (item.value === 'delete') {
                          handleDeleteClick(link);
                        }
                      }}
                    />
                  );
                })
              )}
            </div>

            {/* Pagination */}
            {totalCount > 0 && (
              <div className="flex justify-center mt-10">
                <Pagination
                  currentPage={currentPage}
                  totalPages={Math.ceil(totalCount / 10)}
                  onPageChange={setCurrentPage}
                  size="lg"
                />
              </div>
            )}
          </div>

          {/* 모바일 */}
          <div className="md:hidden flex flex-col items-start w-full px-4" style={{ gap: '20px' }}>
            {/* 링크 카드 영역 */}
            <div className="flex flex-col gap-4 w-full">
              {links.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  즐겨찾기한 링크가 없습니다.
                </div>
              ) : (
                links.map((link) => {
                  const getTimeAgo = (createdAt: string | undefined) => {
                    if (!createdAt) return '10 minutes ago';
                    const now = new Date();
                    const created = new Date(createdAt);
                    const diffInSeconds = Math.floor((now.getTime() - created.getTime()) / 1000);
                    const diffInMinutes = Math.floor(diffInSeconds / 60);
                    const diffInHours = Math.floor(diffInMinutes / 60);
                    const diffInDays = Math.floor(diffInHours / 24);
                    
                    if (diffInDays > 0) return `${diffInDays}일 전`;
                    if (diffInHours > 0) return `${diffInHours}시간 전`;
                    if (diffInMinutes > 0) return `${diffInMinutes}분 전`;
                    return '방금 전';
                  };
                  
                  const formatDate = (createdAt: string | undefined) => {
                    if (!createdAt) return '2023. 3. 15';
                    const date = new Date(createdAt);
                    return `${date.getFullYear()}. ${date.getMonth() + 1}. ${date.getDate()}`;
                  };
                  
                  return (
                    <Card
                      key={link.id}
                      size="sm"
                      state={link.imageSource ? 'default' : 'no-image'}
                      imageUrl={link.imageSource || undefined}
                      title={link.title || '제목 없음'}
                      timeAgo={getTimeAgo(link.createdAt)}
                      date={formatDate(link.createdAt)}
                      isFavorite={link.isFavorite || false}
                      onFavoriteClick={() => handleToggleFavorite(link.id)}
                      onKebabClick={() => setLinkMenuOpen(linkMenuOpen === link.id ? null : link.id)}
                      kebabMenuOpen={linkMenuOpen === link.id}
                      kebabMenuItems={[
                        { label: '수정', value: 'edit' },
                        { label: '삭제', value: 'delete' },
                      ]}
                      onKebabMenuClick={(item) => {
                        if (item.value === 'edit') {
                          handleEditClick(link);
                        } else if (item.value === 'delete') {
                          handleDeleteClick(link);
                        }
                      }}
                    />
                  );
                })
              )}
            </div>

            {/* Pagination */}
            {totalCount > 0 && (
              <div className="flex justify-center mt-10">
                <Pagination
                  currentPage={currentPage}
                  totalPages={Math.ceil(totalCount / 10)}
                  onPageChange={setCurrentPage}
                  size="sm"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer size="lg" />

      {/* Modals */}
      {showEditModal && currentLink && (
        <EditModal
          title="링크 수정"
          placeholder="링크를 입력하세요"
          buttonLabel="변경하기"
          defaultValue={currentLink.url}
          onSave={(url: string) => handleUpdateLink(currentLink.id, url)}
          onClose={() => {
            setShowEditModal(false);
            setCurrentLink(null);
          }}
        />
      )}

      {showDeleteModal && currentLink && (
        <DeleteModal
          title="링크 삭제"
          folderName="정말 이 링크를 삭제하시겠습니까?"
          buttonLabel="삭제하기"
          onDelete={handleDeleteLink}
          onClose={() => {
            setShowDeleteModal(false);
            setCurrentLink(null);
          }}
        />
      )}
    </div>
  );
}

export default function FavoritePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <FavoritePageContent />
    </Suspense>
  );
}
