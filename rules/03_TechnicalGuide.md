🛠️ 기술 스택 및 PWA 구현 가이드
1. 프로젝트 기술 스택
문밖플레이 PWA는 다음과 같은 기술 스택을 기반으로 개발됩니다.

프레임워크: React + TypeScript

UI/CSS: Tailwind CSS + tailwindcss-animate

컴포넌트 라이브러리: @radix-ui/react-*, lucide-react, sonner, framer-motion

상태 관리: React Hooks (useState, useEffect 등)

API 연동: fetch API 또는 axios를 사용한 RESTful API 통신

지도 API: 카카오맵 API

결제 시스템: 아임포트 또는 토스페이먼츠 API 연동

PWA: vite-plugin-pwa를 활용한 빌드 환경 설정

2. 개발 환경 설정
새로운 React 프로젝트를 생성하고 필요한 의존성을 설치합니다.

2.1. 프로젝트 생성 (Vite 권장)
Figma Make에서 개발된 문밖플레이 PWA 앱을 VS Code 로컬 환경으로 이전하기 위해 Vite를 사용하여 React + TypeScript 프로젝트를 생성하는 것을 권장합니다.

npm create vite@latest munbak-play -- --template react-ts
cd munbak-play
npm install

2.2. 의존성 설치
프로젝트에 필요한 UI 컴포넌트, 스타일링, 폼 처리 라이브러리를 한 번에 설치합니다.

Tailwind CSS 및 관련 라이브러리:

npm install -D tailwindcss postcss autoprefixer @tailwindcss/typography tailwindcss-animate
npx tailwindcss init -p

UI 및 기타 라이브러리:

npm install motion/react lucide-react @radix-ui/react-avatar @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-label @radix-ui/react-separator @radix-ui/react-slot @radix-ui/react-tabs @radix-ui/react-toast class-variance-authority clsx tailwind-merge sonner@2.0.3 react-hook-form@7.55.0

2.3. Tailwind CSS 설정 (tailwind.config.js)
프로젝트의 루트에 있는 tailwind.config.js 파일을 다음과 같이 설정합니다.

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // 문밖플레이 브랜드 컬러 적용
        munbakplayRed: "#FF3B5C",
        munbakplayYellow: "#FFD700",
        munbakplayDark: "#222222",
        munbakplayCard: "#333333",
        // 기존 셰드씬 컬러팔레트 유지
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

3. PWA(Progressive Web App) 구현
PWA의 핵심 기능인 오프라인 지원, 설치 기능, 푸시 알림을 구현합니다.

3.1. PWA 플러그인 설치
Vite 프로젝트의 경우 vite-plugin-pwa를 설치합니다.

npm install -D vite-plugin-pwa

3.2. vite.config.ts 파일 수정
PWA 플러그인을 설정하여 Service Worker와 manifest.json을 자동으로 생성합니다.

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      },
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      manifest: {
        name: '문밖플레이(MunbakPlay)',
        short_name: '문밖플레이',
        theme_color: '#FF3B5C',
        background_color: '#222222',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: 'images/icons/icon-72x72.png',
            sizes: '72x72',
            type: 'image/png'
          },
          {
            src: 'images/icons/icon-96x96.png',
            sizes: '96x96',
            type: 'image/png'
          },
          {
            src: 'images/icons/icon-128x128.png',
            sizes: '128x128',
            type: 'image/png'
          },
          {
            src: 'images/icons/icon-144x144.png',
            sizes: '144x144',
            type: 'image/png'
          },
          {
            src: 'images/icons/icon-152x152.png',
            sizes: '152x152',
            type: 'image/png'
          },
          {
            src: 'images/icons/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'images/icons/icon-384x384.png',
            sizes: '384x384',
            type: 'image/png'
          },
          {
            src: 'images/icons/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})

참고: icons에 사용된 이미지 파일들은 public/ 폴더에 미리 준비되어 있어야 합니다.

3.3. 오프라인 기능 구현
Service Worker가 캐싱한 자원 외에도 동적 데이터를 오프라인에서 사용할 수 있도록 IndexedDB 또는 localStorage를 활용한 데이터 캐싱 전략을 추가로 구현합니다.

4. 재사용 가능한 컴포넌트
UI/UX 가이드라인에 따라 재사용 가능한 컴포넌트를 모듈화합니다.

폴더 구조: src/components/ui/ 폴더에 Button.tsx, Card.tsx, Input.tsx 등 공통 컴포넌트를 정의합니다.

레이아웃: 웹과 앱의 레이아웃 차이를 관리하는 반응형 컴포넌트(Header, BottomNavigation)를 별도로 구현합니다.

props: 각 컴포넌트는 props를 통해 동적인 데이터와 스타일을 받을 수 있도록 설계합니다.

5. 데이터 관리
사용자의 활동 기록, 프로필 정보, 이벤트 정보 등은 상태 관리 라이브러리 없이도 React의 useState와 useEffect 훅을 사용하여 관리합니다. 서버와의 통신은 비동기 함수로 처리하며, 로딩 상태와 에러 핸들링 로직을 추가합니다.