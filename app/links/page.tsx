'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FiSearch, FiPlus, FiMoreVertical, FiStar } from 'react-icons/fi';
import { AiFillStar } from 'react-icons/ai';
import type { Link, Folder } from '@/types';
import { ROUTES } from '@/lib/constants';
import { useAuth } from '@/hooks/useAuth';
import { apiClient } from '@/lib/api/client';
import { isValidUrl } from '@/lib/utils';
import Navbar from '@/components/common/Navbar';
import Input from '@/components/ui/Input';

export default function LinksPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const [links, setLinks] = useState<Link[]>([]);
  const [folders, setFolders] = useState<Folder[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [newFolderName, setNewFolderName] = useState('');
  const [showAddFolder, setShowAddFolder] = useState(false);
  const [editingFolder, setEditingFolder] = useState<number | null>(null);
  const [editingLink, setEditingLink] = useState<number | null>(null);
  const [linkMenuOpen, setLinkMenuOpen] = useState<number | null>(null);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push(ROUTES.LOGIN);
      return;
    }
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated, isLoading, router, selectedFolder]);

  const loadData = async () => {
    try {
      const [linksRes, foldersRes] = await Promise.all([
        selectedFolder 
          ? apiClient.getLinksByFolder(selectedFolder)
          : apiClient.getLinks(),
        apiClient.getFolders(),
      ]);
      setLinks(linksRes.data);
      setFolders(foldersRes.data);
    } catch (error) {
      console.error('Failed to load data:', error);
    }
  };

  const handleAddLink = async () => {
    if (!isValidUrl(newLinkUrl)) {
      alert('유효한 URL을 입력해주세요.');
      return;
    }

    try {
      await apiClient.createLink(newLinkUrl, selectedFolder || undefined);
      setNewLinkUrl('');
      loadData();
    } catch (error) {
      console.error('Failed to add link:', error);
      alert('링크 추가에 실패했습니다.');
    }
  };

  const handleAddFolder = async () => {
    if (!newFolderName.trim()) {
      alert('폴더 이름을 입력해주세요.');
      return;
    }

    try {
      await apiClient.createFolder(newFolderName);
      setNewFolderName('');
      setShowAddFolder(false);
      loadData();
    } catch (error) {
      console.error('Failed to add folder:', error);
      alert('폴더 추가에 실패했습니다.');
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

  const handleUpdateLink = async (linkId: number, url: string) => {
    try {
      await apiClient.updateLink(linkId, url);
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
      const link = links.find((l) => l.id === linkId);
      if (!link) return;
      await apiClient.toggleFavorite(linkId, !link.isFavorite);
      loadData();
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
    }
  };

  const filteredLinks = links.filter((link) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      link.url.toLowerCase().includes(query) ||
      link.title?.toLowerCase().includes(query) ||
      link.description?.toLowerCase().includes(query)
    );
  });

  if (isLoading || !isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 검색 바 */}
        <div className="mb-6">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 z-10" />
            <input
              type="text"
              placeholder="링크를 검색해보세요"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pl-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-point focus:border-point"
            />
          </div>
        </div>

        <div className="flex gap-8">
          {/* 폴더 사이드바 */}
          <aside className="w-64 flex-shrink-0">
            <div className="mb-4">
              <button
                onClick={() => setShowAddFolder(true)}
                className="w-full px-3 py-1.5 border-2 border-gray-200 text-black rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center justify-center"
              >
                <FiPlus className="inline mr-2" />
                폴더 추가
              </button>
            </div>

            {showAddFolder && (
              <div className="mb-4 p-4 border border-gray-200 rounded-lg">
                <input
                  type="text"
                  placeholder="폴더 이름"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-point focus:border-point"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleAddFolder}
                    className="flex-1 px-3 py-1.5 bg-point text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    추가
                  </button>
                  <button
                    onClick={() => {
                      setShowAddFolder(false);
                      setNewFolderName('');
                    }}
                    className="flex-1 px-3 py-1.5 border-2 border-gray-200 text-black rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    취소
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <button
                onClick={() => setSelectedFolder(null)}
                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  selectedFolder === null
                    ? 'bg-point text-white'
                    : 'hover:bg-gray-100'
                }`}
              >
                전체
              </button>
              {folders.map((folder) => (
                <div key={folder.id} className="group relative">
                  {editingFolder === folder.id ? (
                    <div className="flex items-center gap-2">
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
                        className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-point focus:border-point"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => setSelectedFolder(folder.id)}
                        className={`flex-1 text-left px-4 py-2 rounded-lg transition-colors ${
                          selectedFolder === folder.id
                            ? 'bg-point text-white'
                            : 'hover:bg-gray-100'
                        }`}
                      >
                        {folder.name} ({folder.linkCount || 0})
                      </button>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setEditingFolder(folder.id)}
                          className="px-2 text-gray-500 hover:text-black"
                        >
                          수정
                        </button>
                        <button
                          onClick={() => handleDeleteFolder(folder.id)}
                          className="px-2 text-error hover:text-red-700"
                        >
                          삭제
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </aside>

          {/* 링크 영역 */}
          <div className="flex-1">
            <div className="mb-6">
              <div className="flex gap-2">
                <Input
                  type="url"
                  placeholder="https://example.com"
                  value={newLinkUrl}
                  onChange={(value) => setNewLinkUrl(value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleAddLink();
                    }
                  }}
                  className="flex-1"
                />
                <button 
                  onClick={handleAddLink}
                  className="px-4 py-2 bg-point text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
                >
                  추가하기
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLinks.map((link) => (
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
                      <div className="relative flex-shrink-0 ml-2">
                        <button
                          onClick={() => setLinkMenuOpen(linkMenuOpen === link.id ? null : link.id)}
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          <FiMoreVertical className="w-5 h-5 text-gray-500" />
                        </button>
                        {linkMenuOpen === link.id && (
                          <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[100px]">
                            <button
                              onClick={() => {
                                const newUrl = prompt('새 URL을 입력하세요:', link.url);
                                if (newUrl && newUrl !== link.url) {
                                  handleUpdateLink(link.id, newUrl);
                                }
                                setLinkMenuOpen(null);
                              }}
                              className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                            >
                              수정
                            </button>
                            <button
                              onClick={() => {
                                handleDeleteLink(link.id);
                                setLinkMenuOpen(null);
                              }}
                              className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-error"
                            >
                              삭제
                            </button>
                          </div>
                        )}
                      </div>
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
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        {new Date(link.createdAt).toLocaleDateString('ko-KR')}
                      </span>
                      <button
                        onClick={() => handleToggleFavorite(link.id)}
                        className="text-gray-500 hover:text-yellow-500 transition-colors"
                      >
                        {link.isFavorite ? (
                          <AiFillStar className="w-5 h-5 text-yellow-500" />
                        ) : (
                          <FiStar className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredLinks.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                {searchQuery ? '검색 결과가 없습니다.' : '링크가 없습니다. 링크를 추가해보세요!'}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

