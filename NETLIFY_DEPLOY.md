# Netlify 배포 가이드

## 1. Netlify 계정 생성 및 로그인
1. [Netlify](https://www.netlify.com/)에 접속하여 계정을 생성하거나 로그인합니다.

## 2. 배포 방법

### 방법 1: Netlify 웹 대시보드 사용 (권장)

1. **GitHub에 코드 푸시**
   ```bash
   git add .
   git commit -m "Netlify 배포 준비"
   git push origin main
   ```

2. **Netlify 대시보드에서 배포**
   - Netlify 대시보드에서 "Add new site" → "Import an existing project" 클릭
   - GitHub 저장소 선택
   - 빌드 설정:
     - Build command: `npm run build`
     - Publish directory: `.next` (또는 자동 감지)
   - "Deploy site" 클릭

### 방법 2: Netlify CLI 사용

1. **Netlify CLI 설치**
   ```bash
   npm install -g netlify-cli
   ```

2. **Netlify 로그인**
   ```bash
   netlify login
   ```

3. **프로젝트 초기화**
   ```bash
   netlify init
   ```

4. **배포**
   ```bash
   netlify deploy --prod
   ```

## 3. 환경 변수 설정

Netlify 대시보드에서 환경 변수를 설정할 수 있습니다:

1. Netlify 대시보드 → Site settings → Environment variables
2. 다음 환경 변수 추가 (필요한 경우):
   - `NEXT_PUBLIC_API_BASE_URL`: API 서버 URL (기본값: `https://linkbrary-api.vercel.app/20-5`)

## 4. 빌드 설정 확인

- **Build command**: `npm run build`
- **Publish directory**: `.next` (Next.js 플러그인이 자동으로 처리)
- **Node version**: 20 (netlify.toml에 설정됨)

## 5. 커스텀 도메인 설정 (선택사항)

1. Netlify 대시보드 → Domain settings
2. "Add custom domain" 클릭
3. 도메인 입력 및 DNS 설정

## 참고사항

- Next.js 16은 Netlify의 Next.js 런타임을 자동으로 사용합니다.
- `@netlify/plugin-nextjs` 플러그인이 자동으로 설치되어 최적화된 빌드를 제공합니다.
- 환경 변수는 `NEXT_PUBLIC_` 접두사가 붙은 것만 클라이언트에서 사용 가능합니다.
