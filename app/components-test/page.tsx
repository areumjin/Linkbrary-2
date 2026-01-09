'use client';

import { useState } from 'react';
import Logo from '@/components/common/Logo';
import Star from '@/components/ui/Star';
import EyeIcon from '@/components/ui/EyeIcon';
import Pagination from '@/components/ui/Pagination';
import CTAButton from '@/components/ui/CTAButton';
import FAB from '@/components/ui/FAB';
import ShareButton from '@/components/ui/ShareButton';
import FolderButton from '@/components/ui/FolderButton';
import SelectMenu from '@/components/ui/SelectMenu';
import Option from '@/components/ui/Option';
import AddLink from '@/components/ui/AddLink';
import SearchBar from '@/components/ui/SearchBar';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import EditModal from '@/components/ui/EditModal';
import ShareModal from '@/components/ui/ShareModal';
import DeleteModal from '@/components/ui/DeleteModal';
import FolderList from '@/components/ui/FolderList';
import AddToFolderModal from '@/components/ui/AddToFolderModal';
import GNB from '@/components/common/GNB';
import Footer from '@/components/common/Footer';

export default function ComponentsTestPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [currentPage2, setCurrentPage2] = useState(1);
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [star1Filled, setStar1Filled] = useState(false);
  const [star2Filled, setStar2Filled] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [input1Value, setInput1Value] = useState('');
  const [input2Value, setInput2Value] = useState('');
  const [input3Value, setInput3Value] = useState('');
  const [input4Value, setInput4Value] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showAddToFolderModal, setShowAddToFolderModal] = useState(false);

  const selectMenuItems = [
    { label: '삭제하기', value: 'delete', onClick: () => alert('삭제하기') },
    { label: '폴더에 추가', value: 'add-to-folder', onClick: () => alert('폴더에 추가') },
  ];

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* GNB */}
        <section style={{ marginBottom: '30px' }}>
          <div style={{ marginBottom: '56px' }}>
            <GNB size="lg" variant="desktop" state="default" onLoginClick={() => alert('로그인')} />
          </div>
          <div style={{ marginBottom: '56px' }}>
            <GNB size="lg" variant="desktop" state="logged-in" userEmail="Codeit@codeit.com" onFavoriteClick={() => alert('즐겨찾기')} />
          </div>
          <div style={{ marginBottom: '56px' }}>
            <GNB size="md" variant="tablet" state="logged-in" userEmail="Codeit@codeit.com" onFavoriteClick={() => alert('즐겨찾기')} />
          </div>
          <div style={{ marginBottom: '56px' }}>
            <GNB size="md" variant="tablet" state="logged-in" userName="진아름" onFavoriteClick={() => alert('즐겨찾기')} />
          </div>
          <div style={{ marginBottom: '56px' }}>
            <GNB size="sm" variant="tablet" state="logged-in" userName="진아름" onFavoriteClick={() => alert('즐겨찾기')} />
          </div>
          <div style={{ marginBottom: '56px' }}>
            <GNB size="xs" variant="mobile" state="default" onLoginClick={() => alert('로그인')} />
          </div>
          <div style={{ marginBottom: '56px' }}>
            <GNB size="xs" variant="mobile" state="logged-in" userName="진아름" onFavoriteClick={() => alert('즐겨찾기')} />
          </div>
        </section>

        {/* Footer */}
        <section className="space-y-6" style={{ marginBottom: '30px' }}>
          <Footer size="lg" />
          <Footer size="sm" />
        </section>

        {/* Logo */}
        <section className="flex items-center gap-6" style={{ marginBottom: '30px' }}>
          <Logo />
        </section>

        {/* Star */}
        <section className="flex items-center gap-6" style={{ marginBottom: '30px' }}>
          <Star 
            variant={star1Filled ? 'filled' : 'default'} 
            onClick={() => setStar1Filled(!star1Filled)}
          />
          <Star 
            variant={star2Filled ? 'filled' : 'default'} 
            size={24}
            onClick={() => setStar2Filled(!star2Filled)}
          />
        </section>

        {/* EyeIcon */}
        <section className="flex items-center gap-6" style={{ marginBottom: '30px' }}>
          <EyeIcon variant="open" />
          <EyeIcon variant="closed" />
        </section>

        {/* Pagination */}
        <section className="space-y-8" style={{ marginBottom: '30px' }}>
          <Pagination
            currentPage={currentPage}
            totalPages={10}
            onPageChange={setCurrentPage}
            size="lg"
          />
          <Pagination
            currentPage={currentPage2}
            totalPages={10}
            onPageChange={setCurrentPage2}
            size="sm"
          />
        </section>

        {/* CTAButton */}
        <section className="space-y-6" style={{ marginBottom: '30px' }}>
          <CTAButton size="lg">CTA 버튼</CTAButton>
          <CTAButton size="sm">CTA 버튼</CTAButton>
        </section>

        {/* FAB */}
        <section style={{ marginBottom: '30px' }}>
          <FAB onClick={() => alert('폴더 추가')}>
            폴더 추가
          </FAB>
        </section>

        {/* ShareButton */}
        <section style={{ marginBottom: '30px' }}>
          <ShareButton onClick={() => alert('공유하기')} />
        </section>

        {/* FolderButton */}
        <section className="space-y-6" style={{ marginBottom: '30px' }}>
          <div className="flex gap-4">
            <FolderButton
              size="lg"
              state={selectedFolder === 'folder1' ? 'selected' : 'default'}
              onClick={() => setSelectedFolder(selectedFolder === 'folder1' ? null : 'folder1')}
            >
              전체
            </FolderButton>
          </div>
          <div className="flex gap-4">
            <FolderButton
              size="sm"
              state={selectedFolder === 'folder2' ? 'selected' : 'default'}
              onClick={() => setSelectedFolder(selectedFolder === 'folder2' ? null : 'folder2')}
            >
              전체
            </FolderButton>
          </div>
        </section>

        {/* SelectMenu */}
        <section style={{ marginBottom: '30px' }}>
          <SelectMenu
            items={selectMenuItems}
            selectedValue="add-to-folder"
          />
        </section>

        {/* Option */}
        <section style={{ marginBottom: '30px' }}>
          <Option
            onShare={() => alert('공유')}
            onRename={() => alert('이름 변경')}
            onDelete={() => alert('삭제')}
          />
        </section>

        {/* AddLink */}
        <section className="space-y-6" style={{ marginBottom: '30px' }}>
          <AddLink size="lg" onAdd={() => alert('링크 추가')} />
          <AddLink size="sm" onAdd={() => alert('링크 추가')} />
        </section>

        {/* SearchBar */}
        <section className="space-y-6" style={{ marginBottom: '30px' }}>
          <SearchBar 
            size="lg" 
            value={searchValue}
            onChange={setSearchValue}
            onClear={() => setSearchValue('')}
          />
          <SearchBar 
            size="sm" 
            value={searchValue}
            onChange={setSearchValue}
            onClear={() => setSearchValue('')}
          />
        </section>

        {/* Input */}
        <section className="space-y-6" style={{ marginBottom: '30px' }}>
          <Input
            state="default"
            showIcon={false}
            placeholder="내용 입력"
            value={input1Value}
            onChange={setInput1Value}
          />
          <Input
            state="active"
            showIcon={false}
            placeholder="내용 입력"
            value={input2Value || "내용 작성 중.."}
            onChange={setInput2Value}
          />
          <Input
            state="default"
            showIcon={true}
            type="password"
            placeholder="내용 입력"
            value={input3Value}
            onChange={setInput3Value}
          />
          <Input
            state="error"
            showIcon={false}
            placeholder="내용 입력"
            value={input4Value || "내용 작성했음"}
            onChange={setInput4Value}
            errorMessage="내용을 다시 작성해주세요"
          />
        </section>

        {/* Card */}
        <section className="space-y-6" style={{ marginBottom: '30px' }}>
          <Card
            size="lg"
            state="default"
            imageUrl="/test.jpeg"
            title="Lorem ipsum dolor sit amet consectetur. Metus amet habitant nunc consequat. Tldkd"
            date="2023. 3. 15"
            timeAgo="10 minutes ago"
            onFavoriteClick={() => alert('즐겨찾기')}
            onKebabClick={() => alert('메뉴')}
          />
          <Card
            size="lg"
            state="hover"
            imageUrl="/test.jpeg"
            title="Lorem ipsum dolor sit amet consectetur. Metus amet habitant nunc consequat. Tldkd"
            date="2023. 3. 15"
            timeAgo="10 minutes ago"
            onFavoriteClick={() => alert('즐겨찾기')}
            onKebabClick={() => alert('메뉴')}
          />
          <Card
            size="lg"
            state="drag"
            imageUrl="/test.jpeg"
            title="Lorem ipsum dolor sit amet consectetur. Metus amet habitant nunc consequat. Tldkd"
            date="2023. 3. 15"
            timeAgo="10 minutes ago"
            onFavoriteClick={() => alert('즐겨찾기')}
            onKebabClick={() => alert('메뉴')}
          />
          <Card
            size="lg"
            state="no-image"
            title="Lorem ipsum dolor sit amet consectetur. Metus amet habitant nunc consequat. Tldkd"
            date="2023. 3. 15"
            timeAgo="10 minutes ago"
            onFavoriteClick={() => alert('즐겨찾기')}
            onKebabClick={() => alert('메뉴')}
          />
          <Card
            size="lg"
            state="static"
            imageUrl="/test.jpeg"
            title="Lorem ipsum dolor sit amet consectetur. Metus amet habitant nunc consequat. Tldkd"
            date="2023. 3. 15"
            timeAgo="10 minutes ago"
            onFavoriteClick={() => alert('즐겨찾기')}
            onKebabClick={() => alert('메뉴')}
          />
        </section>

        {/* EditModal */}
        <section style={{ marginBottom: '30px' }}>
          <button
            onClick={() => setShowEditModal(true)}
            className="px-4 py-2 bg-point text-white rounded"
          >
            편집 모달 열기
          </button>
          {showEditModal && (
            <div 
              className="fixed inset-0 flex items-center justify-center z-50"
              style={{
                background: 'rgba(0, 0, 0, 0.4)',
                boxShadow: '0px 4px 25px rgba(0, 0, 0, 0.08)',
              }}
            >
              <EditModal
                title="폴더 이름 변경"
                placeholder="내용 작성 중.."
                buttonLabel="Label"
                defaultValue=""
                onSave={(value) => {
                  alert(`저장: ${value}`);
                  setShowEditModal(false);
                }}
                onClose={() => setShowEditModal(false)}
              />
            </div>
          )}
        </section>

        {/* ShareModal */}
        <section style={{ marginBottom: '30px' }}>
          <button
            onClick={() => setShowShareModal(true)}
            className="px-4 py-2 bg-point text-white rounded"
          >
            공유 모달 열기
          </button>
          {showShareModal && (
            <div 
              className="fixed inset-0 flex items-center justify-center z-50"
              style={{
                background: 'rgba(0, 0, 0, 0.4)',
                boxShadow: '0px 4px 25px rgba(0, 0, 0, 0.08)',
              }}
            >
              <ShareModal
                title="폴더 공유"
                folderName="폴더명"
                onKakaoClick={() => {
                  alert('카카오톡 공유');
                  setShowShareModal(false);
                }}
                onFacebookClick={() => {
                  alert('페이스북 공유');
                  setShowShareModal(false);
                }}
                onLinkClick={() => {
                  alert('링크 복사');
                  setShowShareModal(false);
                }}
                onClose={() => setShowShareModal(false)}
              />
            </div>
          )}
        </section>

        {/* DeleteModal */}
        <section style={{ marginBottom: '30px' }}>
          <button
            onClick={() => setShowDeleteModal(true)}
            className="px-4 py-2 bg-point text-white rounded"
          >
            삭제 모달 열기
          </button>
          {showDeleteModal && (
            <div 
              className="fixed inset-0 flex items-center justify-center z-50"
              style={{
                background: 'rgba(0, 0, 0, 0.4)',
                boxShadow: '0px 4px 25px rgba(0, 0, 0, 0.08)',
              }}
            >
              <DeleteModal
                title="폴더삭제"
                folderName="폴더명"
                buttonLabel="삭제하기"
                onDelete={() => {
                  alert('삭제되었습니다');
                  setShowDeleteModal(false);
                }}
                onClose={() => setShowDeleteModal(false)}
              />
            </div>
          )}
        </section>

        {/* FolderList */}
        <section style={{ marginBottom: '30px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '8px' }}>
            <FolderList
              folderName="폴더 이름"
              linkCount={5}
              state="default"
            />
            <FolderList
              folderName="폴더 이름"
              linkCount={5}
              state="hover"
            />
            <FolderList
              folderName="폴더 이름"
              linkCount={5}
              state="selected"
            />
          </div>
        </section>

        {/* AddToFolderModal */}
        <section style={{ marginBottom: '30px' }}>
          <button
            onClick={() => setShowAddToFolderModal(true)}
            className="px-4 py-2 bg-point text-white rounded"
          >
            폴더에 추가 모달 열기
          </button>
          {showAddToFolderModal && (
            <div 
              className="fixed inset-0 flex items-center justify-center z-50"
              style={{
                background: 'rgba(0, 0, 0, 0.4)',
                boxShadow: '0px 4px 25px rgba(0, 0, 0, 0.08)',
              }}
            >
              <AddToFolderModal
                title="폴더에 추가"
                description="링크 주소"
                folders={[
                  { id: 1, name: '폴더 이름', linkCount: 5, state: 'default' },
                  { id: 2, name: '폴더 이름', linkCount: 12, state: 'hover' },
                  { id: 3, name: '폴더 이름', linkCount: 3, state: 'default' },
                  { id: 4, name: '폴더 이름', linkCount: 8, state: 'selected' },
                ]}
                buttonLabel="Label"
                onFolderClick={(folderId) => {
                  console.log('폴더 클릭:', folderId);
                }}
                onAdd={() => {
                  alert('추가되었습니다');
                  setShowAddToFolderModal(false);
                }}
                onClose={() => setShowAddToFolderModal(false)}
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

