'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/lib/constants';
import { useAuth } from '@/hooks/useAuth';
import { apiClient } from '@/lib/api/client';

declare global {
  interface Window {
    Kakao: any;
  }
}

interface KakaoLoginButtonProps {
  redirectUri: string;
  teamId?: string;
  redirectTo?: string;
}

export default function KakaoLoginButton({ redirectUri, teamId, redirectTo }: KakaoLoginButtonProps) {
  const router = useRouter();
  const { login: setAuthUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleKakaoLogin = async () => {
    if (!window.Kakao) {
      alert('카카오 SDK가 로드되지 않았습니다.');
      return;
    }

    if (!window.Kakao.isInitialized()) {
      const KAKAO_JS_KEY = process.env.NEXT_PUBLIC_KAKAO_JS_KEY;
      if (!KAKAO_JS_KEY) {
        alert('카카오 JavaScript 키가 설정되지 않았습니다.');
        return;
      }
      window.Kakao.init(KAKAO_JS_KEY);
    }

    setIsLoading(true);

    try {
      // 카카오 로그인
      window.Kakao.Auth.login({
        success: async (authObj: any) => {
          const authorizationCode = authObj.code;

          try {
            // 간편 로그인 시도
            const loginResponse = await apiClient.oauthLogin('kakao', authorizationCode, redirectUri);
            const { accessToken, user } = loginResponse.data;
            
            // 로컬 스토리지에 저장
            localStorage.setItem('accessToken', accessToken);
            localStorage.setItem('user', JSON.stringify(user));
            
            router.push(redirectTo || ROUTES.SHARE);
          } catch (error: any) {
            // 400 에러면 회원가입 진행 (Swagger 문서에 따르면 400이 회원가입 오류)
            if (error.statusCode === 400 || error.statusCode === 404) {
              try {
                // 간편 회원가입 (name은 선택사항)
                const signupResponse = await apiClient.oauthSignup('kakao', authorizationCode, undefined, redirectUri);
                const { accessToken, user } = signupResponse.data;
                
                localStorage.setItem('accessToken', accessToken);
                localStorage.setItem('user', JSON.stringify(user));
                
                router.push(redirectTo || ROUTES.SHARE);
              } catch (signupError) {
                console.error('Kakao signup failed:', signupError);
                alert('회원가입에 실패했습니다.');
              }
            } else {
              console.error('Kakao login failed:', error);
              alert('로그인에 실패했습니다.');
            }
          } finally {
            setIsLoading(false);
          }
        },
        fail: (err: any) => {
          console.error('Kakao login error:', err);
          alert('카카오 로그인에 실패했습니다.');
          setIsLoading(false);
        },
      });
    } catch (error) {
      console.error('Kakao login error:', error);
      alert('카카오 로그인에 실패했습니다.');
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleKakaoLogin}
      className="w-[42px] h-[42px] bg-[#F5E14B] rounded-full flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
      disabled={isLoading}
      aria-label="카카오 로그인"
    >
      <svg
        width="26"
        height="24"
        viewBox="0 0 26 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13 0C5.82 0 0 4.37 0 9.75c0 3.54 2.36 6.71 5.91 8.6L4.73 24l6.36-4.24c.42.03.85.05 1.28.05 7.18 0 13-4.37 13-9.75S20.18 0 13 0z"
          fill="#331D1E"
        />
      </svg>
    </button>
  );
}

