# 문밖플레이 (Munbakplay)

> Let'Go 문밖플레이 토탈 아웃도어 이벤트 플랫폼

## 📖 프로젝트 소개

문밖플레이는 아웃도어 활동을 사랑하는 사람들을 위한 종합 이벤트 플랫폼입니다. 안전한 버디 시스템과 함께 다양한 아웃도어 이벤트를 즐길 수 있는 모바일 우선 PWA 애플리케이션입니다.

### 🎯 주요 특징

- 🤝 **안전한 버디 시스템**: AI 기반 매칭으로 안전한 동반자 찾기
- 📅 **개인화된 캘린더**: 참여한 이벤트와 추천 일정 관리
- 👥 **커뮤니티**: 관심사별 그룹과 활발한 소통
- 🔍 **이벤트 탐색**: 위치, 난이도, 활동별 맞춤 이벤트 검색
- 📱 **PWA 지원**: 모바일 앱과 같은 경험, 오프라인 지원
- 🌙 **다크/라이트 모드**: 사용자 환경에 맞는 테마 선택

## 🚀 시작하기

### 필요 조건

- Node.js 16.0 이상
- npm 또는 yarn

### 설치 및 실행

```bash
# 저장소 클론
git clone https://github.com/gany/munbakplay-pwa.git
cd munbakplay-pwa

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build

# 빌드된 파일 미리보기
npm run preview
```

### 환경 설정

`.env` 파일을 생성하고 다음 변수들을 설정하세요:

```env
VITE_API_BASE_URL=your_api_url
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

## 📱 주요 기능

### 🏠 홈페이지
- 웰컴 배너와 온보딩 태스크
- 오늘의 버디 매칭 시스템
- 실시간 위치 공유 및 SOS 기능
- 빠른 시작 메뉴
- 이번 주 인기 이벤트 (반응형 레이아웃)

### 🤝 버디 시스템
- 실시간 버디 포인트 시스템
- 일일 미션 및 진행률 추적
- 주간 랭킹 시스템
- 안전 기능 통합

### 📅 캘린더
- 개인 일정 관리
- 이벤트 신청 현황 추적
- 추천 이벤트 탐색
- 상태별 일정 필터링

### 🔍 탐색
- 고급 필터링 (지역, 난이도, 활동 유형)
- 실시간 검색
- 카테고리별 이벤트 분류
- 반응형 이벤트 카드

### 👥 커뮤니티
- 6개 주요 카테고리:
  - Event Organizers
  - Run Clubs
  - Locations
  - Activities
  - Distance
  - General
- 팔로우/언팔로우 기능
- 커뮤니티 검색
- 참여 통계 확인

### 👤 프로필
- 개인 통계 및 활동 기록
- 최근 활동 타임라인
- 프로필 편집 및 공유

## 🛠 기술 스택

### Frontend
- **React 18** - 사용자 인터페이스
- **React Router** - 클라이언트 사이드 라우팅
- **Vite** - 빠른 빌드 도구
- **Lucide React** - 모던 아이콘 라이브러리

### 스타일링
- **CSS Variables** - 일관된 디자인 시스템
- **Responsive Design** - 모바일 우선 반응형 디자인
- **Dark/Light Theme** - 사용자 환경 맞춤 테마

### PWA
- **Service Worker** - 오프라인 지원
- **Web App Manifest** - 네이티브 앱 경험
- **Responsive Images** - 최적화된 이미지 로딩

## 📁 프로젝트 구조

```
src/
├── components/          # 공통 컴포넌트
│   ├── Layout/         # 레이아웃 컴포넌트
│   └── Navigation/     # 네비게이션 컴포넌트
├── pages/              # 페이지 컴포넌트
│   ├── HomePage.jsx    # 홈 페이지
│   ├── BuddyPage.jsx   # 버디 시스템
│   ├── CalendarPage.jsx # 캘린더
│   ├── ExplorePage.jsx  # 이벤트 탐색
│   ├── CommunityPage.jsx # 커뮤니티
│   └── ProfilePage.jsx  # 프로필
├── styles/             # 스타일 파일
│   └── globals.css     # 전역 스타일
├── App.jsx            # 메인 앱 컴포넌트
└── main.jsx           # 엔트리 포인트
```

## 🎨 디자인 시스템

### 컬러 팔레트
- **Primary**: `#FF3B5C` (브랜드 레드)
- **Background**: 다크 그라데이션
- **Cards**: 흰색 배경
- **Text**: 계층적 회색 스케일

### 타이포그래피
- 한글 폰트 최적화
- 반응형 폰트 크기
- 명확한 정보 계층

## 🚀 배포

### Vercel 배포
```bash
npm run build
# Vercel에 배포
```

### Netlify 배포
```bash
npm run build
# dist 폴더를 Netlify에 업로드
```

## 🤝 기여하기

1. Fork 프로젝트
2. 새로운 기능 브랜치 생성 (`git checkout -b feature/AmazingFeature`)
3. 변경사항 커밋 (`git commit -m 'Add some AmazingFeature'`)
4. 브랜치에 Push (`git push origin feature/AmazingFeature`)
5. Pull Request 생성

## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 연락처

프로젝트에 대한 질문이나 제안사항이 있으시면 언제든 연락해주세요.

---

**🏔️ 함께 만들어가는 안전한 아웃도어 문화 - 문밖플레이**
