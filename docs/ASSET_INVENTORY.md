# Asset Inventory

## 원칙

- 런타임 이미지는 외부 URL 대신 `src/assets` 하위 로컬 파일을 사용합니다.
- 데이터 JSON의 `sourceUrl`과 `remoteImageUrl`은 출처 추적용입니다.
- 사업실적 데이터의 단일 원본은 `src/data/order.json`입니다.
- `.DS_Store`는 `**/.DS_Store`로 ignore합니다.

## Brand

- 기본 흰색 로고: `src/assets/brand/logo-default-white.png`
- 컬러 투명 로고: `src/assets/brand/logo-primary-transparent.png`
- 기존 홈페이지 상단 흰색 로고: `src/assets/brand/logo-top-white.png`
- 기본 로고 JPG: `src/assets/brand/logo-primary.jpg`
- 흰색 투명 로고: `src/assets/brand/logo-white-transparent.png`
- 원형 심볼: `src/assets/brand/logo-symbol.png`
- 원형 심볼 원본: `src/assets/brand/logo-symbol-original.jpg`
- 메인 홈 로고: `src/assets/brand/main-home-logo.png`

## Main Hero

- 영상: `src/assets/video/main-hero-video.mp4`
- 포스터: `src/assets/video/main-hero-poster.jpg`
- 사용 위치: `src/components/Hero.jsx`, `src/data/homeContent.js`

## Company

- 회사소개 Hero: `src/assets/images/company/company-hero-bg.png`
- CEO 인사말 원본: `src/assets/images/company/greeting-original.png`
- CEO 인사말 리디자인 보관본: `src/assets/images/company/greeting-redesign-01.png`
- 현재 사용 인사말 이미지: `src/assets/images/company/greeting-redesign-02.png` (이미지 내부 서명 포함)
- 경영이념 리디자인: `src/assets/images/company/philosophy-redesign.png`
- 조직도 리디자인: `src/assets/images/company/organization-redesign.png`
- 파트너 배경: `src/assets/images/company/partner-bg-redesign.png`
- 서명 원본/리디자인/투명: `signature-original.jpg`, `signature-redesign.png`, `signature-transparent.png` (현재 인사말 화면 미사용)
- 인증/면허 이미지: `src/assets/images/company/certifications/*`

## Partners

- 폴더: `src/assets/images/partners`
- 파일: `partner-01.jpg`부터 `partner-25.jpg`
- 데이터: `src/data/homeContent.js`의 `partners`
- 사용 위치: `PartnerStrip`, `CompanyPage`의 주거래 시공사 패널

## Construction Orders

- 데이터: `src/data/order.json`
- 이미지 폴더: `src/assets/images/order`
- 총 수주 데이터: 42개
- 목록/상세 이미지: `order-{id}.ext`, `order-{id}-01.ext` 형식
- 사용 위치: `src/components/ProjectDetailPage.jsx`
- 이미지 매핑: `import.meta.glob('../assets/images/order/*')`

## News And Society

- 뉴스 데이터: `src/data/news.json`
- 사회공헌 데이터: `src/data/society.json`
- 뉴스 이미지 폴더: `src/assets/images/news`
- 사회공헌 이미지 폴더: `src/assets/images/society`
- 원본: `http://www.taeilcnt.co.kr/home/center/prom_01_list.jsp`, `prom_02_list.jsp`
- 현재 정리 건수: NEWS 181건, 사회공헌 31건
- 현재 로컬 이미지: NEWS 533개, 사회공헌 62개
- 사용 위치: `src/data/homeContent.js`의 `featuredNews`, `NewsSection`, `PromotionPage`
- 이미지 매핑: `*-01.*` 대표 이미지를 glob으로 연결

## ESG

- ESG 메인 이미지: `src/assets/images/esg/esg-main.png`
- ESG경영 배경: `src/assets/images/esg/esg-management-bg.png`
- 윤리경영 원본/리디자인: `ethics-management-original.png`, `ethics-management-redesign.png`
- 환경경영 이미지: `environment-management.jpg`
- 사용 위치: `ESGBanner`, `ESGPage`

## Recruit

- 채용 Hero: `src/assets/images/recruit/recruit-hero-bg.png`
- 인재상: `talent-profile-redesign.png`
- 평가제도: `evaluation-system-redesign.png`
- 보상제도: `reward-system-redesign.png`
- 사용 위치: `src/data/recruitData.js`, `RecruitPage`

## Promotion And Footer

- 홍보센터 Hero: `src/assets/images/promotion/promotion-hero-bg.png`
- 기존 PR 배경: `src/assets/images/pr/pr-center-bg.png`
- Footer 도시 이미지: `src/assets/images/footer/footer-city.png`

## 확인 필요 자산

- 일부 asset은 현재 문서/보관 목적이며 런타임에서 직접 import되지 않을 수 있습니다.
- 실제 삭제 전에는 `rg "파일명"`과 `npm run build`로 참조 여부를 확인합니다.
