# Linkbrary (링크브러리)

커뮤니티의 기본 기능인 CRUD(생성, 조회, 수정, 삭제)와 링크 공유 기능을 통해 유기적인 SNS 플랫폼을 구현하는 웹 애플리케이션입니다.

## 프로젝트 개요

Linkbrary는 사용자들이 링크를 공유하고 커뮤니티 내에서 연결감을 느낄 수 있는 SNS 플랫폼입니다. 카카오톡, 이메일 공유 기능을 통해 사용자는 외로움을 달래며 멘탈 건강을 지원받을 수 있습니다.

### 주요 기능

- **커뮤니티 CRUD**: 링크 생성, 조회, 수정, 삭제 기능
- **링크 공유**: 카카오톡, 이메일을 통한 링크 공유
- **카드형 UI**: 게시 및 공유를 위한 유연한 사용자 인터페이스
- **OAuth 인증**: 소셜 로그인을 통한 사용자 인증
- **API 통신**: 외부 API 및 SDK 활용

## 기술 스택

- **Frontend**: HTML, CSS (Tailwind CSS), JavaScript, React
- **Framework**: Next.js
- **Version Control**: Git, GitHub
- **Authentication**: OAuth

## 프로젝트 구조

```
linkbrary/
├── app/              # Next.js App Router 페이지 및 레이아웃
├── components/       # React 컴포넌트
├── lib/              # 유틸리티 함수 및 API 클라이언트
├── public/           # 정적 파일
└── ...
```
