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
