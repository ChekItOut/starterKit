# Next.js 15 Starter Kit

모던 웹 개발을 위한 완벽한 시작점입니다. Next.js 15, TypeScript, TailwindCSS v4, shadcn/ui를 기본으로 포함하고 있습니다.

## 🚀 특징

- **Next.js 15**: 최신 App Router와 최적화된 성능
- **TypeScript**: 완전한 타입 안전성
- **TailwindCSS v4**: 모던 CSS 작성 방식
- **shadcn/ui**: 접근성이 좋은 UI 컴포넌트
- **Dark Mode**: next-themes를 사용한 다크모드 지원
- **ESLint & Prettier**: 코드 품질 및 포맷팅
- **반응형 디자인**: 모든 디바이스 지원

## 📋 기술 스택

- **프레임워크**: Next.js 16.1.6
- **언어**: TypeScript 5
- **스타일**: TailwindCSS 4 + shadcn/ui
- **UI 라이브러리**: Radix UI, lucide-react
- **테마**: next-themes
- **개발 도구**: ESLint 9, Prettier 3

## 🛠️ 설치 및 실행

### 1. 프로젝트 시작

```bash
# 의존성 설치 (이미 설치되어 있음)
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 애플리케이션을 확인하세요.

### 3. 빌드

```bash
npm run build
npm run start
```

## 📝 사용 가능한 스크립트

| 명령어 | 설명 |
|--------|------|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 생성 |
| `npm run start` | 빌드된 애플리케이션 실행 |
| `npm run lint` | ESLint 실행 |
| `npm run format` | Prettier로 코드 포맷팅 |
| `npm run type-check` | TypeScript 타입 검사 |

## 📂 프로젝트 구조

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # 루트 레이아웃
│   ├── page.tsx           # 홈페이지
│   └── globals.css        # 전역 스타일
├── components/            # React 컴포넌트
│   ├── layout/           # 레이아웃 컴포넌트
│   │   ├── header.tsx    # 헤더
│   │   └── footer.tsx    # 푸터
│   ├── ui/               # shadcn/ui 컴포넌트
│   ├── theme-provider.tsx    # 테마 프로바이더
│   └── theme-toggle.tsx      # 테마 토글 버튼
├── lib/
│   └── utils.ts          # 유틸리티 함수
├── public/               # 정적 에셋
├── package.json          # 프로젝트 설정
├── tsconfig.json         # TypeScript 설정
├── next.config.ts        # Next.js 설정
└── postcss.config.mjs    # PostCSS 설정
```

## 🎨 다크모드

이 스타터 킷은 `next-themes`를 사용하여 다크모드를 지원합니다.

### 사용 방법

1. 헤더의 테마 토글 버튼을 클릭하여 라이트/다크 모드를 전환합니다.
2. 시스템 테마 설정을 따르도록 "시스템" 옵션을 선택할 수 있습니다.

### 커스터마이징

`app/globals.css`에서 테마 색상 변수를 수정할 수 있습니다:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 240 10% 3.9%;
  /* ... 다른 색상 변수 ... */
}

.dark {
  --background: 240 10% 3.9%;
  --foreground: 0 0% 98%;
  /* ... 다른 색상 변수 ... */
}
```

## 🧩 shadcn/ui 컴포넌트 추가

새로운 shadcn/ui 컴포넌트를 추가하려면:

```bash
npx shadcn@latest add [component-name]
```

예시:
```bash
npx shadcn@latest add alert-dialog
npx shadcn@latest add tabs
```

## 📖 환경 변수

`.env.example` 파일을 `.env.local`로 복사하고 필요한 값을 추가하세요:

```bash
cp .env.example .env.local
```

## 🔧 설정

### TypeScript

`tsconfig.json`에서 경로 별칭이 설정되어 있습니다:

```typescript
// @/ 별칭을 사용하여 import
import { Button } from "@/components/ui/button";
```

### TailwindCSS

TailwindCSS v4는 설정 파일이 선택사항이지만, PostCSS 설정은 필수입니다.
`postcss.config.mjs`에서 `@tailwindcss/postcss` 플러그인을 사용합니다.

### ESLint

`eslint.config.mjs`에서 ESLint 규칙을 커스터마이징할 수 있습니다.

### Prettier

`.prettierrc.json`에서 코드 포맷팅 규칙을 수정할 수 있습니다.

## 🎯 다음 단계

1. **페이지 추가**: `app/` 디렉토리에 새로운 경로를 만들어 페이지를 추가합니다.
2. **컴포넌트 개발**: `components/` 디렉토리에서 재사용 가능한 컴포넌트를 만듭니다.
3. **스타일링**: TailwindCSS 클래스를 사용하여 스타일을 적용합니다.
4. **API 라우트**: `app/api/` 디렉토리에 API 엔드포인트를 구성합니다.
5. **배포**: Vercel, Netlify 등으로 배포합니다.

## 🔗 유용한 링크

- [Next.js 문서](https://nextjs.org/docs)
- [TailwindCSS 문서](https://tailwindcss.com/docs)
- [shadcn/ui 문서](https://ui.shadcn.com)
- [TypeScript 문서](https://www.typescriptlang.org/docs)

## 📄 라이선스

MIT

## 💡 팁

### 개발 중 핫 리로드

Next.js는 파일 저장 시 자동으로 페이지를 새로고침합니다.

### CSS 모듈

컴포넌트별 스타일을 적용하려면 CSS 모듈을 사용할 수 있습니다:

```typescript
import styles from "./MyComponent.module.css";

export function MyComponent() {
  return <div className={styles.container}>...</div>;
}
```

### 이미지 최적화

Next.js의 `Image` 컴포넌트를 사용하여 이미지를 최적화합니다:

```typescript
import Image from "next/image";

export default function MyComponent() {
  return (
    <Image
      src="/my-image.png"
      alt="설명"
      width={300}
      height={300}
    />
  );
}
```

## 🤝 기여

이 스타터 킷을 개선하고 싶다면 피드백과 제안을 환영합니다!

---

**Happy Coding! 🎉**
