// API 엔드포인트
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://linkbrary-api.vercel.app/20-5';

// 라우트 경로
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  LINKS: '/links',
  FAVORITE: '/favorite',
  SHARE: '/share',
  PRIVACY: '/privacy',
  FAQ: '/faq',
} as const;

// 로컬 스토리지 키
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  USER: 'user',
} as const;

// 검증 규칙
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  MIN_PASSWORD_LENGTH: 8,
} as const;

// 에러 메시지
export const ERROR_MESSAGES = {
  EMAIL_FORMAT: '이메일 형식으로 작성해 주세요.',
  PASSWORD_MIN_LENGTH: '8자 이상 작성해 주세요.',
  PASSWORD_MISMATCH: '비밀번호가 일치하지 않습니다.',
  LOGIN_FAILED: '이메일 또는 비밀번호가 일치하지 않습니다.',
} as const;
