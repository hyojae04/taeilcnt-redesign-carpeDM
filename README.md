# 카르페디엠 테일씨엔티 리디자인

태일씨앤티 홈페이지 리뉴얼용 React/Vite 정적 웹사이트입니다. Hash 기반 SPA로 구성되어 있고, 서버 사이드 로직 없이 정적 호스팅을 기준으로 합니다.
보완 필요시 바로 보완할수있도록 하겠습니다!
## 빠른 시작

Node.js 22 LTS 권장.

```bash
npm install
npm run dev
```

개발 서버 기본 주소는 보통 `http://localhost:5173/`입니다.

## 빌드

```bash
npm run build
```

빌드 결과물은 `dist/`에 생성되며 Git 대상에서 제외합니다.

## 문서

다음 작업자는 `docs/README.md`부터 보면 됩니다.

- `docs/ARCHITECTURE.md`: 앱 구조, 라우팅, 데이터 흐름
- `docs/CONTENT_MAP.md`: 화면별 콘텐츠와 데이터 위치
- `docs/DESIGN_GUIDE.md`: 현재 디자인 기준과 스타일 규칙
- `docs/ASSET_INVENTORY.md`: 이미지/영상/데이터 자산 정리
- `docs/DEPENDENCIES.md`: 런타임과 실제 의존성
- `docs/REFACTORING_NOTES.md`: 이번 정리 작업 기록

## 주요 구조

- `src/App.jsx`: hash 값 기준으로 메인/상세 화면 전환
- `src/components`: 화면 섹션, 상세 페이지, 공통 UI 컴포넌트
- `src/data`: 내비게이션, 회사소개, 수주 실적, 뉴스, 사회공헌, 채용 데이터
- `src/assets`: 로고, 영상, 파트너 로고, 프로젝트/뉴스/ESG/회사소개 이미지
- `src/styles`: 공통, 메인, 사업실적, 홍보센터, ESG, 회사소개, 채용 CSS

## 검증

현재 기준 필수 확인 명령은 `npm run build`입니다. 테스트 스크립트는 아직 없습니다.
