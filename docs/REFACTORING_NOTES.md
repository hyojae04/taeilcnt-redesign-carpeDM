# Refactoring Notes

## 목적

전체 코드를 확인한 뒤 미사용 파일, 중복 데이터, 중복 렌더링 패턴을 줄이고 다음 작업자가 구조를 이해하기 쉽게 문서를 재정리했습니다.

## 코드 정리

- `src/data/constructionOrders.json` 삭제: `src/data/order.json`과 동일한 중복 데이터였고, 사업실적 상세도 `order.json`을 단일 원본으로 사용하도록 변경했습니다.
- `src/data/mediaAssets.json` 삭제: 런타임에서 사용되지 않는 asset manifest였고, 자산 설명은 `docs/ASSET_INVENTORY.md`로 정리했습니다.
- `src/components/ProjectCard.jsx` 삭제: 현재 화면에서 import되지 않는 이전 카드 컴포넌트였습니다.
- `src/components/recruit/RecruitPlaceholder.jsx` 삭제: `RecruitPage`가 유효하지 않은 hash를 기본 탭으로 보정하므로 도달 불가능했습니다.
- 회사소개, 홍보센터, 인재채용, 사업실적의 서브 nav를 `DetailTabs` 공통 컴포넌트로 통합했습니다.
- `PromotionPage`는 자체 NEWS/SOCIETY glob 매핑을 제거하고 `featuredNews`를 재사용합니다.
- `homeContent.js`에서 미사용 `featuredProjects`, 프로젝트 이미지 import, `order.json` import를 제거했습니다.
- `companyData.js`에서 미사용 회사소개 이미지 import와 반복 `sourceUrl` 필드를 제거했습니다.
- 회사소개 인증/면허 링크는 `documentImage`와 `documentUrl`을 모두 처리하도록 정리했습니다.
- Header에서 실제 표시되지 않는 언어 선택 markup과 CSS를 제거했습니다.
- 미사용 CSS selector(`project-card`, `card-media`, `card-body`, `recruit-placeholder`, `pager`, `showcase-bg`, `section-title-center`)를 제거했습니다.
- `.gitignore`를 `**/.DS_Store`로 정리하고 추적 중이던 `.DS_Store` 파일을 삭제했습니다.

## 문서 정리

- 루트 `README.md`는 빠른 시작과 문서 링크 중심으로 축소했습니다.
- 기존 루트 `DESIGN.md`, `LIBRARIES.txt` 내용은 `docs/DESIGN_GUIDE.md`, `docs/DEPENDENCIES.md`로 목적에 맞게 재작성했습니다.
- `docs/ARCHITECTURE.md`, `docs/CONTENT_MAP.md`를 추가해 전체 구조와 화면별 수정 위치를 정리했습니다.

## 검증

```bash
npm run build
```

빌드 통과. 리팩토링 후 Vite 변환 모듈 수는 268개에서 265개로 줄었고, JS 번들 gzip 크기는 약 123.87kB에서 114.50kB로 줄었습니다.

## 남은 고려사항

- 테스트 스크립트가 없어 자동 회귀 테스트는 아직 없습니다.
- 이미지 원본 용량이 큰 편이라 추후 WebP 변환이나 lazy loading 전략을 검토할 수 있습니다.
- 유튜브 탭은 현재 정적 샘플 데이터이므로 실제 채널 데이터 연동 여부를 별도로 결정해야 합니다.

## 모바일 레이아웃 및 드롭다운 개편 (2026.05)

- **홍보센터 & 사회공헌 모바일 레이아웃 최적화**:
  - `ArticleDirectory.jsx`에 `data-category` 속성을 부여하여 CSS에서 특정 카테고리를 타게팅할 수 있도록 개선했습니다.
  - 카테고리별로 `공지사항/사회공헌` 및 `수상/기부`는 가로행 리스트 레이아웃, `행사소식/봉사활동`은 1열 카드 레이아웃, `현장소식/교육`은 2열 소형 그리드 레이아웃으로 모바일에 맞게 모바일 구조를 개편했습니다.
  - 모바일 해상도(900px 이하)에서 카테고리 필터 버튼 grid를 감추고 커스텀 스타일이 가미된 select 드롭다운 메뉴로 전환되도록 구현했습니다.
- **회사소개 연혁 개편**:
  - 모바일 화면에서 연혁 이미지의 테두리 radius를 제거하고 양옆 벽에 꽉 차게 가득 차도록 수정했습니다.
  - 텍스트 높이와 이미지 높이가 어우러지도록 크기를 키우고 비율을 최적화했습니다.
- **경영이념 카드 개편**:
  - 모바일에서도 슬로건 li em 블록이 PC 화면처럼 박스의 오른쪽에 자연스럽게 붙도록 구조를 정렬했습니다.
- **상세 탭 밑줄 연장**:
  - `DetailTabs.jsx` 활성화 상태(active)의 밑줄 길이를 연장하여 시인성을 높였습니다.
- **채용 프로세스 및 인사제도 개편**:
  - `RecruitGuideIntro.jsx` 채용절차를 모바일(900px 이하)에서 왼쪽 정렬(가로 행 기반 세로 타임라인 형태)로 재배치하고, 아이콘과 텍스트 간격을 24px로 조정하였습니다.
  - 인사제도 평가제도 카드 내의 등호 박스(`.recruit-eval-equal-box`)의 배경을 제거하고 텍스트 및 기호의 색상을 `+` 기호와 동일하게 `var(--forest-500)`으로 일치시켰습니다.
  - 복리후생 그리드(`.recruit-benefit-grid`)를 모바일에서 1열이 아닌 2열 그리드로 볼 수 있게 변경하고, 좁은 너비에서 가독성이 깨지지 않도록 카드 패딩 및 폰트 크기를 최적화했습니다.
  - 모바일 화면에서 채용 직무 선택 탭을 select 드롭다운 메뉴로 대체하고, 기존의 사용되지 않는 모바일 그리드 탭 관련 CSS를 정리했습니다.

