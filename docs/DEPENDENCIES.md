# Dependencies

## Runtime

- Node.js 22 LTS 권장
- npm

## 실제 package.json 의존성

- `react`: UI 컴포넌트
- `react-dom`: React DOM 렌더링
- `vite`: 개발 서버와 정적 빌드
- `@vitejs/plugin-react`: JSX/Fast Refresh 통합

## 사용하지 않는 라이브러리

현재 프로젝트는 Tailwind, lucide-react, framer-motion, carousel 라이브러리, chart 라이브러리를 설치하지 않았습니다. 아이콘은 `src/components/icons.jsx`와 ESG 카드 내부 SVG로 직접 관리합니다.

## 스크립트

```bash
npm run dev
npm run build
npm run preview
```

## 정적 배포 참고

`vite.config.js`에 `base: './'`가 설정되어 있어 하위 경로나 파일 기반 정적 호스팅에서도 asset 상대 경로가 유지됩니다.
