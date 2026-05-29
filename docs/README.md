# Taeil C&T Redesign Docs

이 폴더는 다음 작업자가 프로젝트를 빠르게 이어받도록 정리한 인수인계 문서입니다.

## 권장 읽는 순서

1. 📂 [ARCHITECTURE.md](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/docs/ARCHITECTURE.md): 라우팅 구조와 컴포넌트-데이터 간 연결 구조를 설명합니다.
2. 📂 [COMPONENTS.md](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/docs/COMPONENTS.md): 주요 React 컴포넌트 목록과 세부 모바일 대응 설계를 보여줍니다.
3. 📂 [DATA.md](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/docs/DATA.md): json/js 정적 데이터 종류와 구조, 유지보수 가이드를 수록했습니다.
4. 📂 [CONTENT_MAP.md](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/docs/CONTENT_MAP.md): 화면별 출력 컴포넌트와 그에 매핑된 데이터 원본 위치를 보여줍니다.
5. 📂 [DESIGN_GUIDE.md](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/docs/DESIGN_GUIDE.md): CSS 스타일 변수 토큰 및 반응형 모바일 디자인 규칙입니다.
6. 📂 [REFACTORING_NOTES.md](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/docs/REFACTORING_NOTES.md): 미사용 리소스 리팩토링 노트 및 최근의 모바일 화면/드롭다운 개편 이력을 제공합니다.
7. 📂 [ASSET_INVENTORY.md](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/docs/ASSET_INVENTORY.md) & [DEPENDENCIES.md](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/docs/DEPENDENCIES.md): 로컬 미디어 자산 목록 및 실 의존성 설명서입니다.

## 프로젝트 한 줄 요약

React 19와 Vite 7 기반의 태일씨앤티 정적 홈페이지 리뉴얼입니다. `window.location.hash`를 이용해 회사소개, 사업실적, 홍보센터, ESG, 인재채용 상세 화면을 전환합니다.

## 작업 전 체크리스트

- `npm install`이 완료되어 있는지 확인합니다.
- 코드 변경 뒤에는 `npm run build`를 실행합니다.
- 새 콘텐츠는 가능하면 `src/data`에 먼저 추가하고 컴포넌트는 데이터를 렌더링만 하도록 유지합니다.
- 새 이미지는 `src/assets` 아래에 넣고 런타임 외부 이미지 URL 의존을 만들지 않습니다.
