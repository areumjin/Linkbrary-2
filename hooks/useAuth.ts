'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { User } from '@/types';
import { STORAGE_KEYS, ROUTES } from '@/lib/constants';
import { apiClient } from '@/lib/api/client';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = localStorage.getItem(STORAGE_KEYS.USER);
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Failed to load user:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await apiClient.login(email, password);
      
      // 응답 구조 확인 및 안전하게 접근
      if (!response) {
        console.error('Invalid API response:', response);
        return { 
          success: false, 
          error: '서버 응답 형식이 올바르지 않습니다.' 
        };
      }
      
      // 디버깅을 위한 로그 출력
      if (process.env.NODE_ENV === 'development') {
        console.log('Login API response:', JSON.stringify(response, null, 2));
      }
      
      // API 응답이 { data: { accessToken, user } } 형태인지, 
      // 또는 직접 { accessToken } 형태인지 확인
      let accessToken: string | undefined;
      let userData: User | undefined;
      
      if (response.data) {
        // { data: { accessToken, user } } 형태
        accessToken = (response.data as any).accessToken;
        userData = (response.data as any).user;
      } else if ((response as any).accessToken) {
        // 직접 { accessToken } 형태 (API 응답 구조에 따라)
        accessToken = (response as any).accessToken;
        userData = (response as any).user;
      }
      
      if (!accessToken) {
        console.error('Missing accessToken:', response);
        return { 
          success: false, 
          error: '로그인 응답에 accessToken이 없습니다.' 
        };
      }
      
      // accessToken 저장
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
      
      // 기존 localStorage에 저장된 사용자 정보 확인 (같은 email로 로그인 시 이전 정보 유지)
      let existingUser: User | null = null;
      try {
        const storedUser = localStorage.getItem(STORAGE_KEYS.USER);
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          // 기존 사용자 정보의 email이 현재 로그인하려는 email과 일치하는지 확인
          if (parsedUser && parsedUser.email === email) {
            existingUser = parsedUser;
          }
        }
      } catch (error) {
        // 기존 사용자 정보를 불러올 수 없는 경우 무시
      }
      
      // user 객체가 없거나 name이 없는 경우, 기존 localStorage의 사용자 정보를 우선 사용
      let finalUserData: User;
      
      if (userData && userData.name && userData.name.trim()) {
        // API 응답에 user 객체가 있고 name이 있는 경우, API 응답 사용
        finalUserData = {
          ...userData,
          email: email, // 입력한 email 보장
        };
      } else if (existingUser && existingUser.name && existingUser.name.trim()) {
        // API 응답에 user 객체가 없거나 name이 없는 경우, 기존 localStorage 정보 사용 (이름 유지)
        finalUserData = {
          ...existingUser,
          email: email, // 현재 로그인한 email로 업데이트
          // 기존 name, imageSource, createdAt은 유지
        };
      } else {
        // 둘 다 없는 경우, 기본 사용자 정보 생성 (name 없음)
        finalUserData = {
          id: userData?.id || existingUser?.id || 0,
          email: email,
          name: userData?.name || existingUser?.name || '',
          imageSource: userData?.imageSource || existingUser?.imageSource,
          createdAt: userData?.createdAt || existingUser?.createdAt || new Date().toISOString(),
        };
      }
      
      // 사용자 정보 저장 (다음 로그인 시에도 사용하기 위함)
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(finalUserData));
      setUser(finalUserData);
      
      // 로그인 성공 시 이동은 호출하는 컴포넌트에서 처리
      return { success: true };
    } catch (error: any) {
      console.error('Login error:', error);
      return { 
        success: false, 
        error: error.message || '로그인에 실패했습니다.' 
      };
    }
  };

  const signup = async (email: string, password: string, name: string) => {
    try {
      const response = await apiClient.signup(email, password, name);
      
      // 응답 구조 확인 및 안전하게 접근
      if (!response) {
        console.error('Invalid API response:', response);
        return { 
          success: false, 
          error: '서버 응답 형식이 올바르지 않습니다.' 
        };
      }
      
      // API 응답이 { data: { accessToken, user } } 형태인지, 
      // 또는 직접 { accessToken } 형태인지 확인
      let accessToken: string | undefined;
      let userData: User | undefined;
      
      const responseData = response.data as any;
      
      if (responseData) {
        // { data: { accessToken, user } } 형태
        accessToken = responseData.accessToken;
        userData = responseData.user;
      } else if ((response as any).accessToken) {
        // 직접 { accessToken } 형태 (API 응답 구조에 따라)
        accessToken = (response as any).accessToken;
        userData = (response as any).user;
      }
      
      if (!accessToken) {
        console.error('Missing accessToken:', response);
        return { 
          success: false, 
          error: '회원가입 응답에 accessToken이 없습니다.' 
        };
      }
      
      // accessToken 저장
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
      
      // 회원가입 시에는 항상 입력한 name을 사용
      // API 응답의 user 객체가 있더라도, name이 없거나 비어있으면 입력한 name으로 설정
      let finalUserData: User;
      
      if (userData) {
        // API 응답에 user 객체가 있는 경우, name을 입력한 값으로 보장
        finalUserData = {
          ...userData,
          name: name.trim() || userData.name || '', // 입력한 name이 있으면 우선 사용
          email: email, // 입력한 email도 보장
        };
      } else {
        // API 응답에 user 객체가 없는 경우, 입력한 정보로 생성
        finalUserData = {
          id: 0, // 임시 ID (실제로는 필요 시 JWT 토큰에서 추출 가능)
          email: email,
          name: name.trim(),
          createdAt: new Date().toISOString(),
        };
      }
      
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(finalUserData));
      setUser(finalUserData);
      
      // 회원가입 성공 시 홈으로 이동 (컴포넌트에서 처리하도록 변경)
      // router.push(ROUTES.HOME);
      return { success: true };
    } catch (error: any) {
      // 에러 객체를 더 자세히 로깅
      console.error('Signup error details:', {
        error,
        message: error?.message,
        statusCode: error?.statusCode,
        toString: error?.toString(),
        stack: error?.stack,
      });
      
      // 다양한 에러 형태 처리
      let errorMessage = '회원가입에 실패했습니다.';
      
      if (error?.message) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      } else if (error?.toString && error.toString() !== '[object Object]') {
        errorMessage = error.toString();
      } else if (error?.error?.message) {
        errorMessage = error.error.message;
      }
      
      return { 
        success: false, 
        error: errorMessage
      };
    }
  };

  const logout = () => {
    // accessToken만 제거하고, USER 정보는 유지 (재로그인 시 이름 표시를 위함)
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    // localStorage.removeItem(STORAGE_KEYS.USER); // USER 정보는 유지하여 재로그인 시 이름 표시
    setUser(null);
    router.push(ROUTES.HOME);
  };

  const isAuthenticated = !!user;

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    signup,
    logout,
  };
}

