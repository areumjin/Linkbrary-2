'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { FiSearch } from 'react-icons/fi';
import type { Link, Folder } from '@/types';
import { ROUTES } from '@/lib/constants';
import { useAuth } from '@/hooks/useAuth';
import { isValidUrl } from '@/lib/utils';
import { apiClient } from '@/lib/api/client';
import GNB from '@/components/common/GNB';
import Footer from '@/components/common/Footer';
import AddLink from '@/components/ui/AddLink';
import AddFolderModal from '@/components/ui/AddFolderModal';
import AddToFolderModal from '@/components/ui/AddToFolderModal';
import Card from '@/components/ui/Card';
import Option from '@/components/ui/Option';
import ShareModal from '@/components/ui/ShareModal';
import EditModal from '@/components/ui/EditModal';
import DeleteModal from '@/components/ui/DeleteModal';
import Pagination from '@/components/ui/Pagination';

function SharePageContent() {
  const router = useRouter();
  const { isAuthenticated, user, isLoading, logout } = useAuth();
  const [url, setUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  // 더미 데이터
  const DUMMY_FOLDERS: Folder[] = [
    {
      id: 1637,
      createdAt: "2026-01-09T00:12:14.569Z",
      name: "히히",
      userId: 1,
      linkCount: 0,
    },
    {
      id: 1636,
      createdAt: "2026-01-09T00:12:13.864Z",
      name: "히히",
      userId: 1,
      linkCount: 0,
    },
  ];

  const DUMMY_LINKS: Link[] = [];

  const [links, setLinks] = useState<Link[]>([]);
  const [folders, setFolders] = useState<Folder[]>(DUMMY_FOLDERS); // 초기값으로 더미 데이터 설정
  const [selectedFolder, setSelectedFolder] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [newFolderName, setNewFolderName] = useState('');
  const [editingFolder, setEditingFolder] = useState<number | null>(null);
  const [editingLink, setEditingLink] = useState<number | null>(null);
  const [linkMenuOpen, setLinkMenuOpen] = useState<number | null>(null);
  const [folderMenuOpen, setFolderMenuOpen] = useState<number | null>(null);
  const [showAddFolderModal, setShowAddFolderModal] = useState(false);
  const [showAddToFolderModal, setShowAddToFolderModal] = useState(false);
  const [pendingLinkUrl, setPendingLinkUrl] = useState<string>('');
  const [selectedFolderForLink, setSelectedFolderForLink] = useState<number | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // 외부 클릭 시 메뉴 닫기
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('[data-menu]')) {
        setLinkMenuOpen(null);
        setFolderMenuOpen(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // 인증되지 않은 경우에도 더미 데이터를 보여주기 위해 리다이렉트하지 않음
  // 필요시 아래 주석을 해제하여 리다이렉트 활성화
  // useEffect(() => {
  //   if (!isLoading && !isAuthenticated) {
  //     router.push(ROUTES.LOGIN);
  //   }
  // }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    // 인증되지 않았어도 더미 데이터를 보여주기 위해 항상 loadData 호출
    // loadData 내부에서 에러 발생 시 더미 데이터 사용
    if (!isLoading) {
      setCurrentPage(1); // 필터 변경 시 첫 페이지로 리셋
      loadData();
    }
  }, [isAuthenticated, selectedFolder, searchQuery]);
  
  useEffect(() => {
    // 페이지 변경 시 데이터 다시 불러오기
    if (!isLoading) {
      loadData();
    }
  }, [currentPage]);

  const loadData = async () => {
    try {
      console.log('Loading data - selectedFolder:', selectedFolder, 'searchQuery:', searchQuery, 'currentPage:', currentPage);
      const pageSize = 10; // 페이지당 링크 개수
      const [linksRes, foldersRes] = await Promise.all([
        selectedFolder 
          ? apiClient.getLinksByFolder(selectedFolder, { page: currentPage, pageSize })
          : apiClient.getLinks({ 
              page: currentPage, 
              pageSize, 
              ...(searchQuery ? { search: searchQuery } : {})
            }),
        apiClient.getFolders(),
      ]);
      
      console.log('Links response:', linksRes);
      console.log('Folders response:', foldersRes);
      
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
          isFavorite: link.favorite !== undefined ? link.favorite : link.isFavorite,
        }));
      }
      
      const foldersData = Array.isArray(foldersRes?.data) ? foldersRes.data : [];
      
      console.log('Setting links:', linksData);
      console.log('Setting folders:', foldersData);
      console.log('Total count:', total);
      
      setLinks(linksData);
      setFolders(foldersData);
      setTotalCount(total);
    } catch (error: any) {
      // 에러 객체를 더 자세히 로깅
      const errorStatus = error?.statusCode || error?.status;
      const errorMessage = error?.message || String(error) || '알 수 없는 오류';
      
      console.error('Failed to load data:', {
        error,
        message: errorMessage,
        statusCode: errorStatus,
        response: error?.response,
        toString: error?.toString(),
        stack: error?.stack,
        isAuthenticated,
      });
      
      // 401 Unauthorized 에러 처리
      if (errorStatus === 401) {
        if (isAuthenticated) {
          // 인증된 사용자가 401을 받으면 토큰이 만료되었거나 유효하지 않음
          console.warn('인증 토큰이 만료되었거나 유효하지 않습니다. 로그아웃 처리합니다.');
          logout();
          // 로그인 페이지로 리다이렉트
          router.push(`${ROUTES.LOGIN}?redirect=${encodeURIComponent('/share')}`);
        } else {
          // 인증되지 않은 경우 더미 데이터 사용
          setFolders(DUMMY_FOLDERS);
          setLinks(DUMMY_LINKS);
          setTotalCount(0);
        }
        return; // 401 에러는 여기서 처리 완료
      }
      
      // 그 외 에러 처리
      if (!isAuthenticated) {
        // 인증되지 않은 경우 더미 데이터 사용
        setFolders(DUMMY_FOLDERS);
        setLinks(DUMMY_LINKS);
        setTotalCount(0);
      } else {
        // 인증된 경우 빈 배열로 설정하여 UI가 깨지지 않도록 함
        setLinks([]);
        setFolders([]);
        setTotalCount(0);
      }
    }
  };

  // 로딩 중일 때만 아무것도 렌더링하지 않음 (인증되지 않아도 더미 데이터 표시)
  if (isLoading) {
    return null;
  }

  const handleFavoriteClick = () => {
    router.push(ROUTES.FAVORITE);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isValidUrl(url)) {
      alert('유효한 URL을 입력해주세요.');
      return;
    }

    // 인증 확인
    if (!isAuthenticated) {
      alert('링크를 추가하려면 로그인이 필요합니다.');
      router.push(`${ROUTES.LOGIN}?redirect=${encodeURIComponent('/share')}`);
      return;
    }

    // 폴더 선택 모달 열기
    setPendingLinkUrl(url);
    setSelectedFolderForLink(null);
    setShowAddToFolderModal(true);
  };

  const handleAddLinkToFolder = async () => {
    if (!pendingLinkUrl) {
      return;
    }

    if (!selectedFolderForLink) {
      alert('폴더를 선택해주세요.');
      return;
    }

    // 인증 확인
    if (!isAuthenticated) {
      alert('링크를 추가하려면 로그인이 필요합니다.');
      setShowAddToFolderModal(false);
      router.push(`${ROUTES.LOGIN}?redirect=${encodeURIComponent('/share')}`);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await apiClient.createLink(pendingLinkUrl, selectedFolderForLink);
      console.log('Link created successfully:', response);
      
      alert('링크가 추가되었습니다!');
      setUrl('');
      setPendingLinkUrl('');
      const addedFolderId = selectedFolderForLink;
      setSelectedFolderForLink(null);
      setShowAddToFolderModal(false);
      
      // 링크를 추가한 폴더를 선택한 상태로 전환
      setSelectedFolder(addedFolderId);
      
      // 해당 폴더의 링크를 직접 다시 로드 (상태 업데이트를 기다리지 않고)
      try {
        const [linksRes, foldersRes] = await Promise.all([
          apiClient.getLinksByFolder(addedFolderId),
          apiClient.getFolders(),
        ]);
        
        console.log('Reloaded links after adding:', linksRes);
        console.log('Reloaded folders after adding:', foldersRes);
        
        // API 응답 구조: { data: { totalCount, list: [...] } } 또는 { data: [...] }
        let linksData: Link[] = [];
        if (linksRes?.data) {
          const responseData = linksRes.data as any;
          if (Array.isArray(responseData)) {
            linksData = responseData;
          } else if (responseData && typeof responseData === 'object' && 'list' in responseData && Array.isArray(responseData.list)) {
            linksData = responseData.list;
          } else {
            linksData = [responseData];
          }
        }
        
        const foldersData = Array.isArray(foldersRes?.data) ? foldersRes.data : [];
        
        setLinks(linksData);
        setFolders(foldersData);
      } catch (reloadError) {
        console.error('Failed to reload data after adding link:', reloadError);
        // 재로드 실패 시 일반 loadData 호출
        await loadData();
      }
      
    } catch (error: any) {
      console.error('Failed to add link:', error);
      
      // 401 Unauthorized 오류 처리
      if (error?.statusCode === 401 || error?.message?.includes('401')) {
        alert('로그인이 만료되었습니다. 다시 로그인해주세요.');
        setShowAddToFolderModal(false);
        router.push(`${ROUTES.LOGIN}?redirect=${encodeURIComponent('/share')}`);
      } else {
        alert(error?.message || '링크 추가에 실패했습니다.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddFolder = async (folderName: string) => {
    if (!folderName.trim()) {
      alert('폴더 이름을 입력해주세요.');
      return;
    }

    try {
      await apiClient.createFolder(folderName);
      setNewFolderName('');
      setShowAddFolderModal(false);
      loadData();
    } catch (error: any) {
      console.error('Failed to add folder:', error);
      
      // 401 Unauthorized 에러 처리
      const errorStatus = error?.statusCode || error?.status;
      if (errorStatus === 401) {
        alert('로그인이 만료되었습니다. 다시 로그인해주세요.');
        logout();
        setShowAddFolderModal(false);
        router.push(`${ROUTES.LOGIN}?redirect=${encodeURIComponent('/share')}`);
        return;
      }
      
      alert(error?.message || '폴더 추가에 실패했습니다.');
    }
  };

  const handleUpdateFolder = async (folderId: number, name: string) => {
    try {
      await apiClient.updateFolder(folderId, name);
      setEditingFolder(null);
      loadData();
    } catch (error) {
      console.error('Failed to update folder:', error);
      alert('폴더 수정에 실패했습니다.');
    }
  };

  const handleDeleteFolder = async (folderId: number) => {
    if (!confirm('정말 이 폴더를 삭제하시겠습니까?')) return;

    try {
      await apiClient.deleteFolder(folderId);
      if (selectedFolder === folderId) {
        setSelectedFolder(null);
      }
      loadData();
    } catch (error) {
      console.error('Failed to delete folder:', error);
      alert('폴더 삭제에 실패했습니다.');
    }
  };

  const handleUpdateLink = async (linkId: number, newUrl: string) => {
    try {
      await apiClient.updateLink(linkId, newUrl);
      setEditingLink(null);
      loadData();
    } catch (error) {
      console.error('Failed to update link:', error);
      alert('링크 수정에 실패했습니다.');
    }
  };

  const handleDeleteLink = async (linkId: number) => {
    if (!confirm('정말 이 링크를 삭제하시겠습니까?')) return;

    try {
      await apiClient.deleteLink(linkId);
      loadData();
    } catch (error) {
      console.error('Failed to delete link:', error);
      alert('링크 삭제에 실패했습니다.');
    }
  };

  const handleToggleFavorite = async (linkId: number) => {
    try {
      const link = links.find(l => l.id === linkId);
      if (link) {
        // 현재 즐겨찾기 상태를 반대로 설정
        const newFavoriteState = !link.isFavorite;
        await apiClient.toggleFavorite(linkId, newFavoriteState);
        // 성공하면 데이터 다시 불러오기
        loadData();
      }
    } catch (error: any) {
      // API 에러 메시지 확인
      // error 객체가 string일 수도 있고 객체일 수도 있음
      let errorMessage = '';
      if (typeof error === 'string') {
        errorMessage = error;
      } else if (error?.message) {
        errorMessage = error.message;
      } else if (error?.error?.message) {
        errorMessage = error.error.message;
      }
      
      // "이미 즐겨찾기에 추가된 링크입니다" 같은 메시지가 오면
      // 현재 상태가 이미 true인 경우이므로 에러를 조용히 처리하고 데이터만 다시 불러옵니다
      if (errorMessage.includes('이미 즐겨찾기') || errorMessage.includes('already')) {
        // 이미 원하는 상태이므로 조용히 처리하고 데이터만 동기화
        loadData();
      } else {
        // 다른 에러는 로그만 남기고 데이터는 다시 불러와서 동기화
        console.error('Failed to toggle favorite:', error);
        loadData();
      }
    }
  };

  // 검색어로 필터링 (selectedFolder가 없을 때만 API에서 검색 처리, 클라이언트는 보조 필터링)
  const filteredLinks = selectedFolder
    ? links
    : links.filter((link) => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return (
          link.url.toLowerCase().includes(query) ||
          link.title?.toLowerCase().includes(query) ||
          link.description?.toLowerCase().includes(query)
        );
      });

  return (
    <div className="relative w-full min-h-screen bg-white overflow-x-hidden">
      {/* Contents */}
      <div className="flex flex-col items-center w-full p-0">
        {/* top - GNB + 링크 추가 섹션 */}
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

          {/* 링크 추가 섹션 - 반응형 */}
          {/* PC (lg+) */}
          <div className="hidden lg:flex flex-col items-center bg-[#F0F6FF] w-full" style={{ paddingTop: '60px', paddingBottom: '90px' }}>
            <div className="w-full max-w-[1200px] flex justify-center px-4">
              <AddLink
                value={url}
                onChange={setUrl}
                onSubmit={handleSubmit}
                placeholder="링크를 추가해 보세요"
                size="lg"
                disabled={isSubmitting}
              />
            </div>
          </div>
          {/* 태블릿 (md) */}
          <div className="hidden md:flex lg:hidden flex-col items-center bg-[#F0F6FF] w-full" style={{ paddingTop: '60px', paddingBottom: '90px' }}>
            <div className="w-full max-w-[698px] flex justify-center px-4">
              <AddLink
                value={url}
                onChange={setUrl}
                onSubmit={handleSubmit}
                placeholder="링크를 추가해 보세요"
                size="lg"
                disabled={isSubmitting}
              />
            </div>
          </div>
          {/* 모바일 */}
          <div className="md:hidden flex flex-col items-center bg-[#F0F6FF] w-full" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
            <div className="px-4 w-full flex justify-center">
              <AddLink
                value={url}
                onChange={setUrl}
                onSubmit={handleSubmit}
                placeholder="링크를 추가해 보세요"
                size="sm"
                disabled={isSubmitting}
              />
            </div>
          </div>
        </div>

        {/* 검색 바 + 폴더 목록 + 링크 카드 영역 - 반응형 */}
        <div className="flex flex-col items-center w-full px-4 md:px-6 lg:px-0" style={{ marginTop: '40px' }}>
          {/* PC (lg+) */}
          <div className="hidden lg:flex flex-col items-start w-full" style={{ width: '1060px', gap: '40px' }}>
            {/* search bar */}
            <div className="box-border flex flex-row items-center justify-between bg-[#F5F5F5] rounded-[10px] w-full h-[54px] relative" style={{ padding: '15px 16px', gap: '8px' }}>
              {/* Frame 4 - 검색 아이콘 + 입력 필드 */}
              <div className="flex flex-row items-center" style={{ gap: '10px', width: searchQuery ? '68px' : '163px', height: '24px' }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-none">
                  <circle cx="6.5" cy="6.5" r="5.5" stroke={searchQuery ? '#6D6AFE' : '#666666'} strokeWidth="1.5"/>
                  <line x1="12" y1="12" x2="15.5" y2="15.5" stroke={searchQuery ? '#6D6AFE' : '#666666'} strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      // 검색 실행 (이미 onChange로 상태가 업데이트되므로 추가 처리 불필요)
                    }
                  }}
                  placeholder="링크를 검색해 보세요"
                  className="bg-transparent border-none outline-none"
                  style={{
                    fontFamily: 'Pretendard',
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '24px',
                    width: searchQuery ? '42px' : '137px',
                    height: '24px',
                    textAlign: 'right',
                    color: searchQuery ? '#373740' : '#666666',
                  }}
                />
              </div>
              {/* 닫기 버튼 (항상 있지만 검색어가 없을 때는 opacity 0) */}
              <button
                onClick={() => setSearchQuery('')}
                className="flex-none cursor-pointer hover:opacity-70 transition-opacity"
                style={{ 
                  width: '24px', 
                  height: '24px', 
                  marginLeft: '16px',
                  opacity: searchQuery ? 1 : 0,
                  pointerEvents: searchQuery ? 'auto' : 'none',
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="12" fill="#CCD5E3"/>
                  <path d="M8 8L16 16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M16 8L8 16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {/* 검색 결과 문구 (검색어가 있을 때만 표시) */}
            {searchQuery && (
              <div className="w-full">
                <h2
                  className="flex items-center"
                  style={{
                    fontFamily: 'Pretendard',
                    fontStyle: 'normal',
                    fontWeight: 600,
                    fontSize: '32px',
                    lineHeight: '38px',
                    letterSpacing: '-0.2px',
                    height: '38px',
                    color: '#373740',
                  }}
                >
                  <span style={{ color: '#000000' }}>{searchQuery}</span>
                  <span style={{ color: '#9FA6B2' }}>으로 검색한 결과입니다.</span>
                </h2>
              </div>
            )}

            {/* Frame 2608796 - 폴더 제목 + 링크 카드 영역 */}
            <div className="flex flex-col items-start w-full" style={{ gap: '24px' }}>
              {/* 폴더 버튼 목록 */}
              <div className="box-border flex flex-row justify-between items-center flex-none" style={{ width: '1060px', height: '35px', padding: 0 }}>
                {/* sorting - 폴더 버튼들 (왼쪽) */}
                <div className="flex flex-col justify-center items-start flex-none" style={{ width: 'auto', maxWidth: '508px', height: '35px', gap: '12px', flexShrink: 1, minWidth: 0 }}>
                  {/* Frame 2608790 */}
                  <div className="flex flex-row items-start flex-none overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" style={{ width: '100%', height: '35px', gap: '8px', flexShrink: 0 }}>
                    <button
                      onClick={() => setSelectedFolder(null)}
                      className={`flex flex-col items-center rounded-[5px] hover:opacity-90 transition-opacity ${
                        selectedFolder === null ? 'bg-[#6D6AFE] border-[#6D6AFE]' : 'bg-white border-[#6D6AFE]'
                      }`}
                      style={{
                        padding: '8px 12px',
                        width: 'auto',
                        minWidth: '52px',
                        height: '35px',
                        border: '1px solid #6D6AFE',
                        fontFamily: 'Pretendard',
                        fontSize: '16px',
                        lineHeight: '19px',
                        fontWeight: 400,
                        color: selectedFolder === null ? '#FFFFFF' : '#000000',
                      }}
                    >
                      <span style={{ whiteSpace: 'nowrap' }}>전체</span>
                    </button>
                    {folders.map((folder) => (
                      <div key={folder.id} className="relative" data-menu>
                        {editingFolder === folder.id ? (
                          <input
                            type="text"
                            defaultValue={folder.name}
                            onBlur={(e) => {
                              if (e.target.value !== folder.name) {
                                handleUpdateFolder(folder.id, e.target.value);
                              } else {
                                setEditingFolder(null);
                              }
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                const input = e.target as HTMLInputElement;
                                if (input.value !== folder.name) {
                                  handleUpdateFolder(folder.id, input.value);
                                } else {
                                  setEditingFolder(null);
                                }
                              } else if (e.key === 'Escape') {
                                setEditingFolder(null);
                              }
                            }}
                            autoFocus
                            className="px-3 py-2 border border-gray-200 rounded-[5px] focus:outline-none focus:ring-2 focus:ring-point"
                            style={{ fontFamily: 'Pretendard', fontSize: '16px', height: '35px' }}
                          />
                        ) : (
                          <button
                            onClick={() => setSelectedFolder(folder.id)}
                            className={`flex flex-col items-center rounded-[5px] hover:opacity-90 transition-opacity ${
                              selectedFolder === folder.id ? 'bg-[#6D6AFE] border-[#6D6AFE]' : 'bg-white border-[#6D6AFE]'
                            }`}
                            style={{
                              padding: '8px 12px',
                              width: 'auto',
                              minWidth: '66px',
                              height: '35px',
                              border: '1px solid #6D6AFE',
                              fontFamily: 'Pretendard',
                              fontSize: '16px',
                              lineHeight: '19px',
                              fontWeight: 400,
                              color: selectedFolder === folder.id ? '#FFFFFF' : '#000000',
                            }}
                          >
                            <span style={{ whiteSpace: 'nowrap' }}>{folder.name}</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Frame 2608805 - 폴더 추가 버튼 (오른쪽, 검색 입력창 오른쪽 끝과 정렬) */}
                <div className="box-border flex flex-row items-center flex-none" style={{ width: '79px', height: '19px', gap: '4px', padding: 0, flexShrink: 0 }}>
                  {/* Frame 2608791 */}
                  <button
                    onClick={() => setShowAddFolderModal(true)}
                    className="flex flex-row items-center hover:opacity-90 transition-opacity whitespace-nowrap"
                    style={{
                      fontFamily: 'Pretendard',
                      fontSize: '16px',
                      lineHeight: '19px',
                      fontWeight: 500,
                      letterSpacing: '-0.3px',
                      color: '#6D6AFE',
                      gap: '4px',
                      height: '19px',
                      padding: 0,
                    }}
                  >
                    {/* 폴더 추가 */}
                    <span style={{ 
                      height: '19px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      fontFamily: 'Pretendard',
                      fontSize: '16px',
                      lineHeight: '19px',
                      fontWeight: 500,
                      whiteSpace: 'nowrap',
                    }}>폴더 추가</span>
                    {/* add */}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '16px', height: '16px', flexShrink: 0 }}>
                      <path d="M8 3V13M3 8H13" stroke="#6D6AFE" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </button>
                </div>
              </div>

              {/* 폴더 제목, 옵션 영역 */}
              <div className="flex flex-row justify-between items-center w-full" style={{ height: '29px', gap: '655px' }}>
                <h2 
                  className="font-semibold text-2xl text-black" 
                  style={{ 
                    fontFamily: 'Pretendard', 
                    fontSize: '24px',
                    lineHeight: '29px',
                    fontWeight: 600,
                    letterSpacing: '-0.2px',
                    color: '#000000'
                  }}
                >
                  {selectedFolder === null 
                    ? '전체' 
                    : folders.find(f => f.id === selectedFolder)?.name || '전체'}
                </h2>
                <Option
                  onShare={selectedFolder !== null ? () => {
                    setShowShareModal(true);
                  } : undefined}
                  onRename={selectedFolder !== null ? () => {
                    setShowEditModal(true);
                  } : undefined}
                  onDelete={selectedFolder !== null ? () => {
                    setShowDeleteModal(true);
                  } : undefined}
                />
              </div>

              {/* 리스트 영역 */}
              <div className="flex flex-col items-center w-full" style={{ gap: '25px' }}>
                {filteredLinks.length > 0 ? (
                  <div className="flex flex-col items-center w-full" style={{ gap: '25px' }}>
                    {Array.from({ length: Math.ceil(filteredLinks.length / 3) }).map((_, rowIndex) => (
                      <div key={rowIndex} className="flex flex-row items-start w-full" style={{ gap: '20px' }}>
                        {filteredLinks.slice(rowIndex * 3, rowIndex * 3 + 3).map((link, linkIndex) => {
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
                                  const newUrl = prompt('새 URL을 입력하세요:', link.url);
                                  if (newUrl && newUrl !== link.url) {
                                    handleUpdateLink(link.id, newUrl);
                                  }
                                  setLinkMenuOpen(null);
                                } else if (item.value === 'delete') {
                                  handleDeleteLink(link.id);
                                  setLinkMenuOpen(null);
                                }
                              }}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500 w-full">
                    {searchQuery ? '검색 결과가 없습니다.' : '링크가 없습니다. 링크를 추가해보세요!'}
                  </div>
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
          </div>

          {/* 태블릿 (md) */}
          <div className="hidden md:flex lg:hidden flex-col items-center w-full max-w-[698px]">
            {/* search bar */}
            <div className="box-border flex flex-row items-center bg-[#F5F5F5] rounded-[10px] w-full h-[54px] px-4 gap-2 relative">
              <div className="flex flex-row items-center gap-2.5 flex-1">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-none">
                  <circle cx="6.5" cy="6.5" r="5.5" stroke="#666666" strokeWidth="1.5"/>
                  <line x1="12" y1="12" x2="15.5" y2="15.5" stroke="#666666" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="링크를 검색해 보세요"
                  className="bg-transparent border-none outline-none flex-1 placeholder:text-[#666666] text-[#666666] text-base"
                  style={{ fontFamily: 'Pretendard' }}
                />
              </div>
              {/* 닫기 버튼 (검색어가 있을 때만 표시) */}
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="flex-none cursor-pointer hover:opacity-70 transition-opacity"
                  style={{ marginLeft: '16px', width: '24px', height: '24px' }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="12" fill="#CCD5E3"/>
                    <path d="M8 8L16 16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M16 8L8 16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </button>
              )}
            </div>

            {/* 검색 결과 문구 (검색어가 있을 때만 표시) */}
            {searchQuery && (
              <div className="w-full mt-6">
                <h2
                  className="flex items-center"
                  style={{
                    fontFamily: 'Pretendard',
                    fontStyle: 'normal',
                    fontWeight: 600,
                    fontSize: '32px',
                    lineHeight: '38px',
                    letterSpacing: '-0.2px',
                    height: '38px',
                  }}
                >
                  <span className="text-black">{searchQuery}</span>
                  <span className="text-[#373740]">으로 검색한 결과입니다.</span>
                </h2>
              </div>
            )}

            {/* 폴더 버튼 목록 */}
            <div className="flex flex-row justify-between items-center w-full mt-8">
              <div className="flex flex-row items-center gap-2 overflow-x-auto flex-1 min-w-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                <div className="flex flex-row items-center gap-2 flex-nowrap">
                  <button
                    onClick={() => setSelectedFolder(null)}
                    className={`px-3 py-2 rounded-[5px] border border-[#6D6AFE] whitespace-nowrap hover:opacity-90 transition-opacity ${
                      selectedFolder === null ? 'bg-[#6D6AFE] text-white' : 'bg-white text-black'
                    }`}
                    style={{ fontFamily: 'Pretendard', fontSize: '16px' }}
                  >
                    전체
                  </button>
                  {folders.map((folder) => (
                    <div key={folder.id} className="relative" data-menu>
                      {editingFolder === folder.id ? (
                        <input
                          type="text"
                          defaultValue={folder.name}
                          onBlur={(e) => {
                            if (e.target.value !== folder.name) {
                              handleUpdateFolder(folder.id, e.target.value);
                            } else {
                              setEditingFolder(null);
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              const input = e.target as HTMLInputElement;
                              if (input.value !== folder.name) {
                                handleUpdateFolder(folder.id, input.value);
                              } else {
                                setEditingFolder(null);
                              }
                            } else if (e.key === 'Escape') {
                              setEditingFolder(null);
                            }
                          }}
                          autoFocus
                          className="px-3 py-2 border border-gray-200 rounded-[5px] focus:outline-none focus:ring-2 focus:ring-point"
                          style={{ fontFamily: 'Pretendard', fontSize: '16px', height: '35px' }}
                        />
                      ) : (
                        <button
                          onClick={() => setSelectedFolder(folder.id)}
                          className={`px-3 py-2 rounded-[5px] border border-[#6D6AFE] whitespace-nowrap hover:opacity-90 transition-opacity ${
                            selectedFolder === folder.id ? 'bg-[#6D6AFE] text-white' : 'bg-white text-black'
                          }`}
                          style={{ fontFamily: 'Pretendard', fontSize: '16px', height: '35px' }}
                        >
                          {folder.name}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setShowAddFolderModal(true)}
                className="flex flex-row items-center gap-1 text-[#6D6AFE] hover:opacity-90 transition-opacity ml-4 whitespace-nowrap"
                style={{ fontFamily: 'Pretendard', fontSize: '16px', fontWeight: 500 }}
              >
                <span>폴더 추가</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 3V13M3 8H13" stroke="#6D6AFE" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {/* 제목 + 옵션 */}
            <div className="flex flex-row justify-between items-center w-full mt-8">
              <h2 className="font-semibold text-2xl text-black" style={{ fontFamily: 'Pretendard', letterSpacing: '-0.2px' }}>
                {selectedFolder === null ? '전체' : folders.find(f => f.id === selectedFolder)?.name || '전체'}
              </h2>
              <Option
                onShare={selectedFolder !== null ? () => setShowShareModal(true) : undefined}
                onRename={selectedFolder !== null ? () => setShowEditModal(true) : undefined}
                onDelete={selectedFolder !== null ? () => setShowDeleteModal(true) : undefined}
              />
            </div>

            {/* 카드 그리드 - 태블릿: 2열 */}
            <div className="w-full mt-6">
              {filteredLinks.length > 0 ? (
                <div className="grid grid-cols-2 gap-4">
                  {filteredLinks.map((link) => {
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
                            const newUrl = prompt('새 URL을 입력하세요:', link.url);
                            if (newUrl && newUrl !== link.url) {
                              handleUpdateLink(link.id, newUrl);
                            }
                            setLinkMenuOpen(null);
                          } else if (item.value === 'delete') {
                            handleDeleteLink(link.id);
                            setLinkMenuOpen(null);
                          }
                        }}
                      />
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500 w-full">
                  {searchQuery ? '검색 결과가 없습니다.' : '링크가 없습니다. 링크를 추가해보세요!'}
                </div>
              )}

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
          </div>

          {/* 모바일 */}
          <div className="md:hidden flex flex-col items-center w-full">
            {/* search bar */}
            <div className="box-border flex flex-row items-center bg-[#F5F5F5] rounded-[10px] w-full h-[54px] px-4 gap-2 relative">
              <div className="flex flex-row items-center gap-2.5 flex-1">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-none">
                  <circle cx="6.5" cy="6.5" r="5.5" stroke="#666666" strokeWidth="1.5"/>
                  <line x1="12" y1="12" x2="15.5" y2="15.5" stroke="#666666" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="링크를 검색해 보세요"
                  className="bg-transparent border-none outline-none flex-1 placeholder:text-[#666666] text-[#666666] text-base"
                  style={{ fontFamily: 'Pretendard' }}
                />
              </div>
              {/* 닫기 버튼 (검색어가 있을 때만 표시) */}
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="flex-none cursor-pointer hover:opacity-70 transition-opacity"
                  style={{ marginLeft: '16px', width: '24px', height: '24px' }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="12" fill="#CCD5E3"/>
                    <path d="M8 8L16 16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M16 8L8 16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </button>
              )}
            </div>

            {/* 검색 결과 문구 (검색어가 있을 때만 표시) */}
            {searchQuery && (
              <div className="w-full mt-6 px-4">
                <h2
                  className="flex flex-wrap items-center"
                  style={{
                    fontFamily: 'Pretendard',
                    fontStyle: 'normal',
                    fontWeight: 600,
                    fontSize: '24px',
                    lineHeight: '29px',
                    letterSpacing: '-0.2px',
                    minHeight: '38px',
                  }}
                >
                  <span className="text-black">{searchQuery}</span>
                  <span className="text-[#373740]">으로 검색한 결과입니다.</span>
                </h2>
              </div>
            )}

            {/* 폴더 버튼 목록 */}
            <div className="flex flex-row justify-between items-center w-full mt-6">
              <div className="flex flex-row items-center gap-2 overflow-x-auto flex-1 min-w-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                <div className="flex flex-row items-center gap-2 flex-nowrap">
                  <button
                    onClick={() => setSelectedFolder(null)}
                    className={`px-3 py-2 rounded-[5px] border border-[#6D6AFE] whitespace-nowrap hover:opacity-90 transition-opacity ${
                      selectedFolder === null ? 'bg-[#6D6AFE] text-white' : 'bg-white text-black'
                    }`}
                    style={{ fontFamily: 'Pretendard', fontSize: '16px' }}
                  >
                    전체
                  </button>
                  {folders.map((folder) => (
                    <div key={folder.id} className="relative" data-menu>
                      {editingFolder === folder.id ? (
                        <input
                          type="text"
                          defaultValue={folder.name}
                          onBlur={(e) => {
                            if (e.target.value !== folder.name) {
                              handleUpdateFolder(folder.id, e.target.value);
                            } else {
                              setEditingFolder(null);
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              const input = e.target as HTMLInputElement;
                              if (input.value !== folder.name) {
                                handleUpdateFolder(folder.id, input.value);
                              } else {
                                setEditingFolder(null);
                              }
                            } else if (e.key === 'Escape') {
                              setEditingFolder(null);
                            }
                          }}
                          autoFocus
                          className="px-3 py-2 border border-gray-200 rounded-[5px] focus:outline-none focus:ring-2 focus:ring-point"
                          style={{ fontFamily: 'Pretendard', fontSize: '16px', height: '35px' }}
                        />
                      ) : (
                        <button
                          onClick={() => setSelectedFolder(folder.id)}
                          className={`px-3 py-2 rounded-[5px] border border-[#6D6AFE] whitespace-nowrap hover:opacity-90 transition-opacity ${
                            selectedFolder === folder.id ? 'bg-[#6D6AFE] text-white' : 'bg-white text-black'
                          }`}
                          style={{ fontFamily: 'Pretendard', fontSize: '16px', height: '35px' }}
                        >
                          {folder.name}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setShowAddFolderModal(true)}
                className="flex flex-row items-center gap-1 text-[#6D6AFE] hover:opacity-90 transition-opacity ml-4 whitespace-nowrap"
                style={{ fontFamily: 'Pretendard', fontSize: '16px', fontWeight: 500 }}
              >
                <span>폴더 추가</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 3V13M3 8H13" stroke="#6D6AFE" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {/* 제목 + 옵션 */}
            <div className="flex flex-row justify-between items-center w-full mt-6">
              <h2 className="font-semibold text-xl text-black" style={{ fontFamily: 'Pretendard', letterSpacing: '-0.2px' }}>
                {selectedFolder === null ? '전체' : folders.find(f => f.id === selectedFolder)?.name || '전체'}
              </h2>
              <Option
                onShare={selectedFolder !== null ? () => setShowShareModal(true) : undefined}
                onRename={selectedFolder !== null ? () => setShowEditModal(true) : undefined}
                onDelete={selectedFolder !== null ? () => setShowDeleteModal(true) : undefined}
              />
            </div>

            {/* 카드 그리드 - 모바일: 1열 */}
            <div className="w-full mt-6">
              {filteredLinks.length > 0 ? (
                <div className="flex flex-col gap-4">
                  {filteredLinks.map((link) => {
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
                            const newUrl = prompt('새 URL을 입력하세요:', link.url);
                            if (newUrl && newUrl !== link.url) {
                              handleUpdateLink(link.id, newUrl);
                            }
                            setLinkMenuOpen(null);
                          } else if (item.value === 'delete') {
                            handleDeleteLink(link.id);
                            setLinkMenuOpen(null);
                          }
                        }}
                      />
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500 w-full">
                  {searchQuery ? '검색 결과가 없습니다.' : '링크가 없습니다. 링크를 추가해보세요!'}
                </div>
              )}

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

        {/* Footer - 반응형 */}
        <div className="w-full mt-12 md:mt-16 lg:mt-20">
          {/* PC (lg+) */}
          <div className="hidden lg:block">
            <Footer size="lg" />
          </div>
          {/* 태블릿/모바일 */}
          <div className="lg:hidden">
            <Footer size="sm" />
          </div>
        </div>
      </div>

      {/* 폴더 추가 모달 */}
      <AddFolderModal
        isOpen={showAddFolderModal}
        folderName={newFolderName}
        onFolderNameChange={setNewFolderName}
        onAdd={async () => {
          if (!newFolderName.trim()) {
            alert('폴더 이름을 입력해주세요.');
            return;
          }
          await handleAddFolder(newFolderName.trim());
          setShowAddFolderModal(false);
          setNewFolderName('');
        }}
        onClose={() => {
          setShowAddFolderModal(false);
          setNewFolderName('');
        }}
      />

      {/* 폴더에 추가 모달 */}
      {showAddToFolderModal && (
        <div 
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{
            background: 'rgba(0, 0, 0, 0.4)',
            boxShadow: '0px 4px 25px rgba(0, 0, 0, 0.08)',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowAddToFolderModal(false);
              setPendingLinkUrl('');
              setSelectedFolderForLink(null);
            }
          }}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <AddToFolderModal
              title="폴더에 추가"
              description={pendingLinkUrl}
              folders={folders.map(f => ({
                id: Number(f.id),
                name: f.name,
                linkCount: f.linkCount || 0,
              }))}
              selectedFolderId={selectedFolderForLink}
              buttonLabel="추가하기"
              onFolderClick={(folderId) => setSelectedFolderForLink(folderId)}
              onAdd={handleAddLinkToFolder}
              onClose={() => {
                setShowAddToFolderModal(false);
                setPendingLinkUrl('');
                setSelectedFolderForLink(null);
              }}
            />
          </div>
        </div>
      )}

      {/* 공유 모달 */}
      {showShareModal && selectedFolder !== null && (
        <ShareModal
          title="폴더 공유"
          folderName={folders.find(f => f.id === selectedFolder)?.name || '폴더명'}
          onKakaoClick={() => {
            // 카카오톡 공유 기능
            alert('카카오톡 공유 기능은 준비 중입니다.');
          }}
          onFacebookClick={() => {
            // 페이스북 공유 기능
            alert('페이스북 공유 기능은 준비 중입니다.');
          }}
          onLinkClick={() => {
            // 링크 복사 기능
            const folderUrl = `${window.location.origin}/share?folder=${selectedFolder}`;
            navigator.clipboard.writeText(folderUrl).then(() => {
              alert('링크가 클립보드에 복사되었습니다.');
            });
          }}
          onClose={() => setShowShareModal(false)}
        />
      )}

      {/* 이름 변경 모달 */}
      {showEditModal && selectedFolder !== null && (
        <EditModal
          title="폴더 이름 변경"
          placeholder="폴더 이름"
          buttonLabel="변경하기"
          defaultValue={folders.find(f => f.id === selectedFolder)?.name || ''}
          onSave={(newName) => {
            if (selectedFolder !== null && newName.trim()) {
              handleUpdateFolder(selectedFolder, newName.trim());
              setShowEditModal(false);
            }
          }}
          onClose={() => setShowEditModal(false)}
        />
      )}

      {/* 삭제 모달 */}
      {showDeleteModal && selectedFolder !== null && (
        <DeleteModal
          title="폴더 삭제"
          folderName={folders.find(f => f.id === selectedFolder)?.name || '폴더명'}
          buttonLabel="삭제하기"
          onDelete={async () => {
            if (selectedFolder !== null) {
              try {
                await apiClient.deleteFolder(selectedFolder);
                setSelectedFolder(null);
                setShowDeleteModal(false);
                loadData();
              } catch (error) {
                console.error('Failed to delete folder:', error);
                alert('폴더 삭제에 실패했습니다.');
              }
            }
          }}
          onClose={() => setShowDeleteModal(false)}
        />
      )}
    </div>
  );
}

export default function SharePage() {
  return (
    <Suspense>
      <SharePageContent />
    </Suspense>
  );
}
