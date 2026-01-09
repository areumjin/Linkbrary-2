// 사용자 관련 타입
export interface User {
  id: number;
  email: string;
  name: string;
  imageSource?: string;
  createdAt: string;
}

// 링크 관련 타입
export interface Link {
  id: number;
  url: string;
  title: string;
  description: string;
  imageSource: string;
  createdAt: string;
  folderId?: number;
  isFavorite?: boolean;
}

// 폴더 관련 타입
export interface Folder {
  id: number;
  name: string;
  userId: number;
  linkCount?: number;
  createdAt: string;
}

// API 응답 타입
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface ApiError {
  message: string;
  statusCode?: number;
}

// OAuth 관련 타입
export interface OAuthApp {
  provider: 'kakao';
  appKey: string;
}

export interface OAuthToken {
  token: string;
  redirectUri?: string;
}

// 폼 검증 타입
export interface FormErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
}

