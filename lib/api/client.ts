import { API_BASE_URL, STORAGE_KEYS } from '@/lib/constants';
import type { ApiResponse, ApiError, User, Link, Folder } from '@/types';

class ApiClient {
  private baseURL: string;

  constructor() {
    this.baseURL = API_BASE_URL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const token = this.getToken();
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string> || {}),
    };

    // 로그인/회원가입은 토큰이 필요 없으므로 토큰 추가하지 않음
    if (token && !endpoint.includes('/auth/sign-in') && !endpoint.includes('/auth/sign-up')) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const url = `${this.baseURL}${endpoint}`;
    
    // 디버깅을 위한 로그
    if (process.env.NODE_ENV === 'development') {
      console.log('API Request:', {
        url,
        method: options.method || 'GET',
        headers,
        body: options.body,
      });
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      // 디버깅을 위한 응답 로그
      if (process.env.NODE_ENV === 'development') {
        console.log('API Response:', {
          url,
          status: response.status,
          statusText: response.statusText,
          headers: Object.fromEntries(response.headers.entries()),
        });
      }

      if (!response.ok) {
        let errorMessage = `HTTP error! status: ${response.status}`;
        let statusCode = response.status;
        
        // Content-Type 확인
        const contentType = response.headers.get('content-type');
        const isJson = contentType && contentType.includes('application/json');
        
        if (isJson) {
          try {
            const errorData = await response.json();
            
            // Prisma 에러 처리 (P2002: unique constraint violation)
            // Prisma 에러는 중첩된 구조일 수 있음
            if (errorData.code === 'P2002' || errorData.error?.code === 'P2002' || errorData.name === 'PrismaClientKnownRequestError') {
              const prismaError = errorData.code === 'P2002' ? errorData : (errorData.error || errorData);
              
              // 이메일 중복인 경우
              if (prismaError?.meta?.target?.includes('email') || 
                  errorData.message?.toLowerCase().includes('email') ||
                  errorData.message?.includes('이메일')) {
                errorMessage = '이미 가입된 이메일입니다.';
              } else {
                errorMessage = '이미 사용 중인 정보입니다.';
              }
              
              // 개발 환경에서만 상세 로그
              if (process.env.NODE_ENV === 'development') {
                console.log('Prisma P2002 에러 (이메일 중복):', JSON.stringify(errorData, null, 2));
              }
            } else {
              // 디버깅을 위한 전체 에러 데이터 로그 (P2002가 아닌 경우만)
              if (process.env.NODE_ENV === 'development') {
                console.error('API Error (full):', JSON.stringify(errorData, null, 2));
              }
              // 여러 가능한 에러 메시지 필드 확인
              errorMessage = errorData.message || errorData.error?.message || errorData.error || errorData.errorMessage || errorMessage;
              
              // "이미 즐겨찾기에 추가된 링크입니다" 같은 비즈니스 로직 에러는 개발 환경에서만 로그
              if (errorMessage.includes('이미 즐겨찾기') || errorMessage.includes('already') || errorMessage.includes('이미 추가')) {
                if (process.env.NODE_ENV === 'development') {
                  console.log('비즈니스 로직 에러 (정상 동작):', errorMessage);
                }
              }
            }
            
            statusCode = errorData.statusCode || response.status;
            
          } catch (parseError) {
            // JSON 파싱 실패 시 기본 메시지 사용
            if (process.env.NODE_ENV === 'development') {
              console.error('Failed to parse error response:', parseError);
              // 응답 본문을 텍스트로 읽어서 로그
              try {
                const text = await response.clone().text();
                console.error('Error response body (text):', text.substring(0, 500));
              } catch (textError) {
                console.error('Failed to read error response as text:', textError);
              }
            }
          }
        } else {
          // HTML 응답인 경우
          // 엔드포인트에 따라 다른 메시지 표시
          if (endpoint.includes('/sign-in')) {
            // 로그인
            if (statusCode === 401) {
              errorMessage = '이메일 또는 비밀번호가 일치하지 않습니다.';
            }
          } else if (endpoint.includes('/sign-up')) {
            // 회원가입
            if (statusCode === 401) {
              errorMessage = '이미 가입된 이메일이거나 회원가입에 실패했습니다.';
            } else if (statusCode === 400) {
              errorMessage = '입력 정보를 확인해주세요.';
            }
          } else {
            // 기타 엔드포인트
            if (statusCode === 401) {
              errorMessage = '인증이 필요합니다. 다시 로그인해주세요.';
            } else if (statusCode === 404) {
              errorMessage = '요청한 리소스를 찾을 수 없습니다.';
            } else if (statusCode === 500) {
              errorMessage = '서버 오류가 발생했습니다.';
            }
          }
        }
        
        const error: ApiError = {
          message: errorMessage,
          statusCode,
        };
        throw error;
      }

      // 204 No Content는 body가 없음
      if (response.status === 204) {
        return { data: undefined as any };
      }

      const data = await response.json();
      
      // 디버깅을 위한 로그
      if (process.env.NODE_ENV === 'development') {
        console.log('API Success Response:', JSON.stringify(data, null, 2));
      }
      
      // API 응답이 { data: ... } 형태인지 확인
      // 일부 API는 직접 데이터를 반환할 수도 있음
      if (data.data !== undefined) {
        return data; // { data: { accessToken, user } } 형태
      } else {
        // 직접 반환되는 경우 { data: ... } 형태로 래핑
        return { data };
      }
    } catch (error) {
      if (error instanceof Error) {
        throw { message: error.message } as ApiError;
      }
      throw error;
    }
  }

  private getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  }

  // 인증 관련 API
  async login(email: string, password: string): Promise<ApiResponse<{ accessToken: string; user: User }>> {
    return this.request('/auth/sign-in', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async signup(email: string, password: string, name: string): Promise<ApiResponse<{ accessToken: string; user: User }>> {
    // name이 공백만 있는 경우 trim 처리
    const trimmedName = name.trim();
    
    // 디버깅을 위한 로그
    if (process.env.NODE_ENV === 'development') {
      console.log('Signup request:', { email, password: '***', name: trimmedName });
    }
    
    return this.request('/auth/sign-up', {
      method: 'POST',
      body: JSON.stringify({ email, password, name: trimmedName }),
    });
  }

  async oauthLogin(provider: 'kakao' | 'google', token: string, redirectUri?: string): Promise<ApiResponse<{ accessToken: string; user: User }>> {
    return this.request(`/auth/sign-in/${provider}`, {
      method: 'POST',
      body: JSON.stringify({ token, redirectUri }),
    });
  }

  async oauthSignup(provider: 'kakao' | 'google', token: string, name?: string, redirectUri?: string): Promise<ApiResponse<{ accessToken: string; user: User }>> {
    return this.request(`/auth/sign-up/${provider}`, {
      method: 'POST',
      body: JSON.stringify({ token, ...(name && { name }), redirectUri }),
    });
  }

  // OAuth 앱 등록
  async registerOAuthApp(provider: 'kakao', appKey: string): Promise<ApiResponse<void>> {
    // teamId는 API_BASE_URL에 이미 포함되어 있음 (20-5)
    return this.request('/oauthApps', {
      method: 'POST',
      body: JSON.stringify({ provider, appKey }),
    });
  }

  // 링크 관련 API
  // GET /{teamId}/links - 유저의 전체 링크 조회
  async getLinks(options?: { page?: number; pageSize?: number; search?: string }): Promise<ApiResponse<Link[]>> {
    const params = new URLSearchParams();
    if (options?.page) params.append('page', options.page.toString());
    if (options?.pageSize) params.append('pageSize', options.pageSize.toString());
    if (options?.search) params.append('search', options.search);
    const query = params.toString() ? `?${params.toString()}` : '';
    return this.request(`/links${query}`);
  }

  // GET /{teamId}/folders/{folderId}/links - 폴더에 속한 링크 조회
  async getLinksByFolder(folderId: number, options?: { page?: number; pageSize?: number }): Promise<ApiResponse<Link[]>> {
    const params = new URLSearchParams();
    if (options?.page) params.append('page', options.page.toString());
    if (options?.pageSize) params.append('pageSize', options.pageSize.toString());
    const query = params.toString() ? `?${params.toString()}` : '';
    return this.request(`/folders/${folderId}/links${query}`);
  }

  // GET /{teamId}/favorites - 유저의 즐겨찾기 링크 조회
  async getFavoriteLinks(options?: { page?: number; pageSize?: number }): Promise<ApiResponse<Link[]>> {
    const params = new URLSearchParams();
    if (options?.page) params.append('page', options.page.toString());
    if (options?.pageSize) params.append('pageSize', options.pageSize.toString());
    const query = params.toString() ? `?${params.toString()}` : '';
    return this.request(`/favorites${query}`);
  }

  // POST /{teamId}/links - 링크 생성
  async createLink(url: string, folderId?: number): Promise<ApiResponse<Link>> {
    return this.request('/links', {
      method: 'POST',
      body: JSON.stringify({ url, folderId }),
    });
  }

  // PUT /{teamId}/links/{linkId} - 링크 URL 수정
  async updateLink(linkId: number, url: string): Promise<ApiResponse<Link>> {
    return this.request(`/links/${linkId}`, {
      method: 'PUT',
      body: JSON.stringify({ url }),
    });
  }

  // DELETE /{teamId}/links/{linkId} - 링크 삭제
  async deleteLink(linkId: number): Promise<ApiResponse<void>> {
    return this.request(`/links/${linkId}`, {
      method: 'DELETE',
    });
  }

  // PUT /{teamId}/links/{linkId}/favorite - 링크의 즐겨찾기 설정
  async toggleFavorite(linkId: number, favorite: boolean): Promise<ApiResponse<Link>> {
    return this.request(`/links/${linkId}/favorite`, {
      method: 'PUT',
      body: JSON.stringify({ favorite }),
    });
  }

  // 폴더 관련 API
  // GET /{teamId}/folders - 유저의 모든 폴더 조회
  async getFolders(): Promise<ApiResponse<Folder[]>> {
    return this.request('/folders');
  }

  // GET /{teamId}/folders/{folderId} - 폴더 조회
  async getFolder(folderId: number): Promise<ApiResponse<Folder>> {
    return this.request(`/folders/${folderId}`);
  }

  // POST /{teamId}/folders - 유저의 폴더 생성
  async createFolder(name: string): Promise<ApiResponse<Folder>> {
    return this.request('/folders', {
      method: 'POST',
      body: JSON.stringify({ name }),
    });
  }

  // PUT /{teamId}/folders/{folderId} - 폴더 이름 수정
  async updateFolder(folderId: number, name: string): Promise<ApiResponse<Folder>> {
    return this.request(`/folders/${folderId}`, {
      method: 'PUT',
      body: JSON.stringify({ name }),
    });
  }

  // DELETE /{teamId}/folders/{folderId} - 폴더 삭제
  async deleteFolder(folderId: number): Promise<ApiResponse<void>> {
    return this.request(`/folders/${folderId}`, {
      method: 'DELETE',
    });
  }

  // 사용자 관련 API
  async getMe(): Promise<ApiResponse<User>> {
    return this.request('/users/me');
  }
}

export const apiClient = new ApiClient();

