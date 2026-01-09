'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/lib/constants';
import GNB from '@/components/common/GNB';
import Footer from '@/components/common/Footer';
import { useAuth } from '@/hooks/useAuth';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, user, logout } = useAuth();

  const handleLoginClick = () => {
    router.push(ROUTES.LOGIN);
  };

  const handleFavoriteClick = () => {
    router.push(ROUTES.FAVORITE);
  };

  const handleAddLinkClick = () => {
    if (isAuthenticated) {
      router.push(ROUTES.SHARE);
    } else {
      router.push(`${ROUTES.LOGIN}?redirect=${encodeURIComponent(ROUTES.SHARE)}`);
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-white overflow-x-hidden">
      {/* Contents */}
      <div className="flex flex-col items-center w-full p-0">
        {/* GNB */}
        <div className="w-full">
          <GNB
            size="lg"
            state={isAuthenticated ? 'logged-in' : 'default'}
            variant="desktop"
            onLoginClick={handleLoginClick}
            onFavoriteClick={handleFavoriteClick}
            onLogoutClick={logout}
            userName={user?.name && user.name.trim() ? user.name : undefined}
            userEmail={user?.email || undefined}
            userProfileImage={user?.imageSource || undefined}
          />
        </div>

        {/* contents-01 - Hero Section */}
        <section className="relative w-full bg-[#F0F6FF] px-4">
          {/* PC(lg+)는 Figma 세로 간격(70/40/40/590)을 grid row로 고정, 가로는 max-w로 반응형 유지 */}
          <div className="hidden lg:grid w-full h-[953px] grid-rows-[70px_160px_40px_53px_40px_590px] justify-items-center">
            <div />
            <h1 className="w-full max-w-[708px] font-bold text-[64px] leading-[80px] text-center">
              <span
                className="inline-block bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(91.26deg, #6D6AFE 17.28%, #FF9F9F 74.98%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  backgroundSize: '100% 100%',
                  backgroundRepeat: 'no-repeat',
                }}
              >
                세상의 모든 정보
              </span>
              <span className="text-black">를</span>
              <br />
              <span className="text-black">쉽게 저장하고 관리해 보세요</span>
            </h1>
            <div />
            <button
              onClick={handleAddLinkClick}
              className="w-[350px] h-[53px] flex flex-row justify-center items-center px-5 py-4 gap-2.5 hover:opacity-90 transition-opacity"
              style={{
                background: 'linear-gradient(90.99deg, #6D6AFE 0.12%, #6AE3FE 101.84%)',
                borderRadius: '8px',
              }}
            >
              <span 
                className="font-semibold flex items-center"
                style={{
                  fontFamily: 'Pretendard',
                  fontStyle: 'normal',
                  fontWeight: 600,
                  fontSize: '18px',
                  lineHeight: '22px',
                  color: '#F5F5F5',
                  width: '98px',
                  height: '21px',
                }}
              >
                링크 추가하기
              </span>
            </button>
            <div />
            <div className="w-full max-w-[1200px] h-[590px]">
              <img
                src="/images/contents-01.png"
                alt="Hero"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* 태블릿(md) - 698px 중심 레이아웃 */}
          <div className="hidden md:flex lg:hidden flex-col items-center justify-start gap-[40px] pt-20 pb-20 w-full">
            <h1 className="w-full max-w-[472px] font-bold text-[64px] leading-[80px] text-center">
              <span
                className="inline-block bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(91.26deg, #6D6AFE 17.28%, #FF9F9F 74.98%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  backgroundSize: '100% 100%',
                  backgroundRepeat: 'no-repeat',
                }}
              >
                세상의 모든 정보
              </span>
              <span className="text-black">를</span>
              <br />
              <span className="text-black">쉽게 저장하고</span>
              <br />
              <span className="text-black">관리해 보세요</span>
            </h1>
            <button
              onClick={handleAddLinkClick}
              className="w-[350px] h-[53px] flex flex-row justify-center items-center px-5 py-4 gap-2.5 hover:opacity-90 transition-opacity"
              style={{
                background: 'linear-gradient(90.99deg, #6D6AFE 0.12%, #6AE3FE 101.84%)',
                borderRadius: '8px',
              }}
            >
              <span 
                className="font-semibold flex items-center"
                style={{
                  fontFamily: 'Pretendard',
                  fontStyle: 'normal',
                  fontWeight: 600,
                  fontSize: '18px',
                  lineHeight: '22px',
                  color: '#F5F5F5',
                  width: '98px',
                  height: '21px',
                }}
              >
                링크 추가하기
              </span>
            </button>
            <div className="w-full max-w-[698px] h-auto">
              <img
                src="/images/contents-01.png"
                alt="Hero"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* 모바일 전용 - 작은 화면 (390px 기준) */}
          <div className="md:hidden flex flex-col items-center justify-center gap-[24px] pt-10 pb-10 w-full px-4">
            <h1 className="w-full font-bold text-[32px] leading-[42px] text-center">
              <span
                className="inline-block bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(91.26deg, #6D6AFE 17.28%, #FF9F9F 74.98%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  backgroundSize: '100% 100%',
                  backgroundRepeat: 'no-repeat',
                }}
              >
                세상의 모든 정보
              </span>
              <span className="text-black">를</span>
              <br />
              <span className="text-black">쉽게 저장하고</span>
              <br />
              <span className="text-black">관리해 보세요</span>
            </h1>
            <button
              onClick={handleAddLinkClick}
              className="w-[200px] h-[37px] flex flex-row justify-center items-center px-4 py-2.5 gap-2.5 rounded-lg hover:opacity-90 transition-opacity mx-auto"
              style={{
                background: 'linear-gradient(90.99deg, #6D6AFE 0.12%, #6AE3FE 101.84%)',
                borderRadius: '8px',
              }}
            >
              <span 
                className="font-semibold flex items-center"
                style={{
                  fontFamily: 'Pretendard',
                  fontStyle: 'normal',
                  fontWeight: 600,
                  fontSize: '14px',
                  lineHeight: '17px',
                  color: '#F5F5F5',
                }}
              >
                링크 추가하기
              </span>
            </button>
            <div className="w-full max-w-[325px] h-auto mx-auto">
              <img
                src="/images/contents-01.png"
                alt="Hero"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </section>

        {/* contents-02 */}
        <section className="relative w-full px-4 md:px-0 py-20 md:py-0 md:mt-[50px] lg:py-0 lg:mt-0 flex flex-col items-center">
          {/* PC(lg+)는 세로(120/450/50)만 고정, 가로는 max-w로 반응형 유지 */}
          <div className="hidden lg:grid w-full h-[620px] grid-rows-[120px_450px_50px] justify-items-center">
            <div />
            <div className="w-full max-w-[998px] flex flex-row items-center gap-[157px]">
              {/* text */}
              <div className="w-[291px] flex flex-col items-start gap-[10px] flex-none">
                <h2 className="w-[259px] font-bold text-[48px] leading-[57px] tracking-[-0.3px]">
                  <span
                    className="inline-block bg-clip-text text-transparent"
                    style={{
                      backgroundImage: 'linear-gradient(95.63deg, #FE8A8A 1.72%, #A4CEFF 74.97%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      backgroundSize: '100% 100%',
                      backgroundRepeat: 'no-repeat',
                    }}
                  >
                    원하는 링크
                  </span>
                  <span className="text-black">를</span>
                  <br />
                  <span className="text-black">저장하세요</span>
                </h2>
                <p className="w-[257px] font-medium text-[16px] leading-[24px] text-[#6B6B6B]">
                  나중에 읽고 싶은 글, 다시 보고 싶은 영상,<br />
                  사고 싶은 옷, 기억하고 싶은 모든 것을<br />
                  한 공간에 저장하세요.
                </p>
              </div>

              {/* img1 */}
              <div className="w-[550px] h-[450px] bg-[#F0F6FF] rounded-[15px] flex-none overflow-hidden">
                <img
                  src="/images/contents-02.png"
                  alt="Save Links"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <div />
          </div>

          {/* 태블릿(md) - 698px 중심 레이아웃, 섹션 높이 445px */}
          <div className="hidden md:flex lg:hidden w-full h-[445px] justify-center items-center">
            <div className="w-full max-w-[698px] flex flex-row items-center justify-center gap-[51px]">
              {/* Text Section - 262x196 */}
              <div className="flex flex-col items-start w-[262px] h-[196px] gap-[10px] flex-none">
                <h2 className="w-[262px] h-[114px] font-bold text-[48px] leading-[57px] tracking-[-0.3px]">
                  <span
                    className="inline-block bg-clip-text text-transparent"
                    style={{
                      backgroundImage: 'linear-gradient(95.63deg, #FE8A8A 1.72%, #A4CEFF 74.97%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      backgroundSize: '100% 100%',
                      backgroundRepeat: 'no-repeat',
                    }}
                  >
                    원하는 링크
                  </span>
                  <span className="text-black">를</span>
                  <br />
                  <span className="text-black">저장하세요</span>
                </h2>
                <p className="w-[262px] h-[72px] font-medium text-[16px] leading-[150%] text-[#6B6B6B]">
                  나중에 읽고 싶은 글, 다시 보고 싶은 영상, 사고 싶은 옷, 기억하고 싶은 모든 것을 한 공간에 저장하세요.
                </p>
              </div>

              {/* Image Section - 385x315 */}
              <div className="w-[385px] h-[315px] bg-[#F0F6FF] rounded-[15px] flex-none relative">
                <img
                  src="/images/contents-02.png"
                  alt="Save Links"
                  className="w-full h-full object-contain rounded-[15px]"
                />
              </div>
            </div>
          </div>

          {/* 모바일 전용 - 작은 화면 (390px 기준, 섹션 높이 451px) */}
          <div className="md:hidden w-full h-[451px] flex justify-center items-center pt-[40px] px-4">
            <div className="w-[325px] flex flex-col items-start justify-center gap-[24px]">
              {/* Text Section - 325x85 */}
              <div className="flex flex-col items-start w-[325px] gap-[10px] flex-none">
                <h2 className="w-[325px] h-[29px] font-bold text-[24px] leading-[29px] tracking-[-0.3px]">
                  <span
                    className="inline-block bg-clip-text text-transparent"
                    style={{
                      backgroundImage: 'linear-gradient(96.57deg, #FE8A8A 1.73%, #A4CEFF 33.89%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      backgroundSize: '100% 100%',
                      backgroundRepeat: 'no-repeat',
                    }}
                  >
                    원하는 링크
                  </span>
                  <span className="text-black">를 저장하세요</span>
                </h2>
                <p className="w-[325px] font-medium text-[15px] leading-[150%] text-[#6B6B6B]">
                  나중에 읽고 싶은 글, 다시 보고 싶은 영상, 사고 싶은 옷,<br />
                  기억하고 싶은 모든 것을 한 공간에 저장하세요.
                </p>
              </div>

              {/* Image Section - 325x265.91 */}
              <div className="w-[325px] h-[265.91px] bg-[#F0F6FF] rounded-[15px] flex-none relative">
                <img
                  src="/images/contents-02.png"
                  alt="Save Links"
                  className="w-full h-full object-contain rounded-[15px]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* contents-03 */}
        <section className="relative w-full min-h-[415px] md:min-h-[415px] lg:min-h-[550px] flex items-center justify-center py-12 md:py-16 lg:py-20 px-4 md:px-0">
          {/* PC/태블릿 공통 - 가로 레이아웃 */}
          <div className="hidden md:flex w-full max-w-[698px] lg:max-w-[998px] mx-auto flex-row items-center gap-[51px] lg:gap-[157px]">
            {/* Image Section */}
            <div className="w-[385px] md:w-[385px] lg:w-[550px] h-[315px] md:h-[315px] lg:h-[450px] bg-[#F0F6FF] rounded-[15px] flex-none relative">
              <img
                src="/images/contents-03.png"
                alt="Folder Management"
                className="w-full h-full object-contain rounded-[15px]"
              />
            </div>

            {/* Text Section */}
            <div className="flex flex-col items-start w-[262px] md:w-[262px] lg:w-[291px] gap-2.5 flex-none">
              <h2 className="w-full font-bold text-[48px] leading-[57px] tracking-[-0.3px] text-black">
                <span className="text-black">링크를 폴더로</span>
                <br />
                <span
                  className="inline bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(277.01deg, #6FBAFF 59.22%, #FFD88B 93.66%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent',
                    WebkitTextFillColor: 'transparent',
                    backgroundSize: '100% 100%',
                    backgroundRepeat: 'no-repeat',
                  }}
                >
                  관리
                </span>
                <span className="text-black">하세요</span>
              </h2>
              <p className="w-full font-medium text-[16px] leading-6 text-[#6B6B6B]">
                나만의 폴더를 무제한으로 만들고
                <br />
                다양하게 활용할 수 있습니다.
              </p>
            </div>
          </div>

          {/* 모바일 전용 (390px 기준) */}
          <div className="md:hidden w-full max-w-[325px] mx-auto flex flex-col items-start justify-center gap-[24px] py-10">
            {/* Text Section */}
            <div className="flex flex-col items-start w-full gap-[10px] flex-none">
              <h2 className="w-full font-bold text-[24px] leading-[29px] tracking-[-0.3px] text-black">
                <span className="text-black">링크를 폴더로 </span>
                <span
                  className="inline bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(277.01deg, #6FBAFF 59.22%, #FFD88B 93.66%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '100% 100%',
                    backgroundRepeat: 'no-repeat',
                  }}
                >
                  관리
                </span>
                <span className="text-black">하세요</span>
              </h2>
              <p className="w-full font-medium text-[15px] leading-[150%] text-[#6B6B6B]">
                나만의 폴더를 무제한으로 만들고 다양하게 활용할 수<br />
                있습니다.
              </p>
            </div>

            {/* Image Section */}
            <div className="w-full h-auto bg-[#F0F6FF] rounded-[15px] flex-none relative">
              <img
                src="/images/contents-03.png"
                alt="Folder Management"
                className="w-full h-auto object-contain rounded-[15px]"
              />
            </div>
          </div>
        </section>

        {/* contents-04 */}
        <section className="relative w-full min-h-[415px] md:min-h-[415px] lg:min-h-[550px] flex items-center justify-center py-12 md:py-16 lg:py-20 px-4 md:px-0">
          {/* PC(lg+) 전용 */}
          <div className="hidden lg:flex w-full max-w-[998px] mx-auto flex-row items-center gap-[157px]">
            {/* Text Section */}
            <div className="flex flex-col items-start w-[291px] gap-2.5 flex-none">
              <h2 className="w-full font-bold text-[48px] leading-[57px] tracking-[-0.3px] text-black">
                저장한 링크를<br />
                <span
                  className="inline-block bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(99.5deg, #6D7CCD 0%, #6D7CCD 70%, rgba(82, 136, 133, 0.22) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '100% 100%',
                    backgroundRepeat: 'no-repeat',
                  }}
                >
                  공유
                </span>
                <span className="text-black">해 보세요</span>
              </h2>
              <p className="w-full font-medium text-[16px] leading-6 text-[#6B6B6B]">
                여러 링크를 폴더에 담고 공유할 수 있습니다.
                <br />
                가족, 친구, 동료들에게 쉽고 빠르게 링크를
                <br />
                공유해 보세요.
              </p>
            </div>

            {/* Image Section */}
            <div className="w-[550px] h-[450px] rounded-[15px] flex-none relative">
              <img
                src="/images/contents-04.png"
                alt="Share Links"
                className="w-full h-full object-contain rounded-[15px]"
              />
            </div>
          </div>

          {/* 태블릿(md) 전용 */}
          <div className="hidden md:flex lg:hidden w-full max-w-[698px] mx-auto flex-row items-center gap-[51px]">
            {/* Text Section */}
            <div className="flex flex-col items-start w-[262px] gap-2.5 flex-none">
              <h2 className="w-full font-bold text-[48px] leading-[57px] tracking-[-0.3px] text-black">
                저장한 링크를<br />
                <span
                  className="inline-block bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(99.5deg, #6D7CCD 0%, #6D7CCD 70%, rgba(82, 136, 133, 0.22) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '100% 100%',
                    backgroundRepeat: 'no-repeat',
                  }}
                >
                  공유
                </span>
                <span className="text-black">해 보세요</span>
              </h2>
              <p className="w-full font-medium text-[16px] leading-6 text-[#6B6B6B]">
                여러 링크를 폴더에 담고 공유할 수<br />
                있습니다. 가족, 친구, 동료들에게 쉽고<br />
                빠르게 링크를 공유해 보세요.
              </p>
            </div>

            {/* Image Section */}
            <div className="w-[385px] h-[315px] rounded-[15px] flex-none relative">
              <img
                src="/images/contents-04.png"
                alt="Share Links"
                className="w-full h-full object-contain rounded-[15px]"
              />
            </div>
          </div>

          {/* 모바일 전용 (390px 기준) */}
          <div className="md:hidden w-full max-w-[325px] mx-auto flex flex-col items-start justify-center gap-[24px] py-10">
            {/* Text Section */}
            <div className="flex flex-col items-start w-full gap-[10px] flex-none">
              <h2 className="w-full font-bold text-[24px] leading-[29px] tracking-[-0.3px] text-black">
                <span className="text-black">저장한 링크를 </span>
                <span
                  className="inline-block bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(99.5deg, #6D7CCD 0%, #6D7CCD 70%, rgba(82, 136, 133, 0.22) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '100% 100%',
                    backgroundRepeat: 'no-repeat',
                  }}
                >
                  공유
                </span>
                <span className="text-black">해 보세요</span>
              </h2>
              <p className="w-full font-medium text-[15px] leading-[150%] text-[#6B6B6B]">
                여러 링크를 폴더에 담고 공유할 수 있습니다. 가족,<br />
                친구, 동료들에게 쉽고 빠르게 링크를 공유해 보세요.
              </p>
            </div>

            {/* Image Section */}
            <div className="w-full h-auto rounded-[15px] flex-none relative">
              <img
                src="/images/contents-04.png"
                alt="Share Links"
                className="w-full h-auto object-contain rounded-[15px]"
              />
            </div>
          </div>
        </section>

        {/* contents-05 */}
        <section className="relative w-full min-h-[415px] md:min-h-[415px] lg:min-h-[550px] flex items-center justify-center py-12 md:py-16 lg:py-20 px-4 md:px-0">
          {/* PC/태블릿 공통 */}
          <div className="hidden md:flex w-full max-w-[698px] lg:max-w-[998px] mx-auto flex-row items-center gap-[51px] lg:gap-[157px]">
            {/* Image Section */}
            <div className="w-[385px] md:w-[385px] lg:w-[550px] h-[315px] md:h-[315px] lg:h-[450px] bg-[#F0F6FF] rounded-[15px] flex-none relative">
              <img
                src="/images/contents-05.png"
                alt="Search Links"
                className="w-full h-full object-contain rounded-[15px]"
              />
            </div>

            {/* Text Section */}
            <div className="flex flex-col items-start w-[262px] md:w-[262px] lg:w-[291px] gap-2.5 flex-none">
              <h2 className="w-full font-bold text-[48px] leading-[57px] tracking-[-0.3px] text-black">
                저장한 링크를{' '}
                <span
                  className="inline-block bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(91.26deg, #FE578F 0%, #68E8F9 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '100% 100%',
                    backgroundRepeat: 'no-repeat',
                  }}
                >
                  검색
                </span>
                <span className="text-black">해 보세요</span>
              </h2>
              <p className="w-full font-medium text-[16px] leading-6 text-[#6B6B6B]">
                중요한 정보들을 검색으로 쉽게 찾아보세요.
              </p>
            </div>
          </div>

          {/* 모바일 전용 (390px 기준) */}
          <div className="md:hidden w-full max-w-[325px] mx-auto flex flex-col items-start justify-center gap-[24px] py-10">
            {/* Text Section */}
            <div className="flex flex-col items-start w-full gap-[10px] flex-none">
              <h2 className="w-full font-bold text-[24px] leading-[29px] tracking-[-0.3px] text-black">
                <span className="text-black">저장한 링크를 </span>
                <span
                  className="inline-block bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(91.26deg, #FE578F 0%, #68E8F9 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '100% 100%',
                    backgroundRepeat: 'no-repeat',
                  }}
                >
                  검색
                </span>
                <span className="text-black">해 보세요</span>
              </h2>
              <p className="w-full font-medium text-[15px] leading-[150%] text-[#6B6B6B]">
                중요한 정보들을 검색으로 쉽게 찾아보세요.
              </p>
            </div>

            {/* Image Section */}
            <div className="w-full h-auto bg-[#F0F6FF] rounded-[15px] flex-none relative">
              <img
                src="/images/contents-05.png"
                alt="Search Links"
                className="w-full h-auto object-contain rounded-[15px]"
              />
            </div>
          </div>
        </section>

        {/* Footer */}
        <div className="w-full">
          <Footer size="lg" />
        </div>
      </div>
    </div>
  );
}
