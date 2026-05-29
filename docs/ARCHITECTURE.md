# Architecture

## 앱 개요

이 프로젝트는 React/Vite 정적 SPA입니다. 별도 라우터 라이브러리 없이 `src/App.jsx`가 현재 hash 값을 읽어 메인 화면과 상세 화면을 분기합니다.

## 실행 흐름

1. `index.html`이 `#root`와 `/src/main.jsx`를 로드합니다.
2. `src/main.jsx`가 React root를 만들고 `App`을 렌더링합니다.
3. `src/App.jsx`가 `hashchange` 이벤트를 구독합니다.
4. hash 값에 따라 메인, 회사소개, 사업실적, 홍보센터, ESG, 인재채용 페이지를 렌더링합니다.
5. 화면 전환 시 상세 페이지는 상단으로 스크롤되고, 섹션 fade-in observer가 다시 연결됩니다.

## Hash 라우팅

- 빈 hash 또는 그 외 기본값: 메인 화면
- `#company-*`: `CompanyPage`
- `#projects`, `#projects-*`, `#project-map`: `ProjectDetailPage`
- `#news`, `#promotion-youtube`: `PromotionPage`
- `#esg`, `#esg-social`: `ESGPage`
- `#recruit-*`: `RecruitPage`

## 주요 모듈

- `src/data/navigation.js`: GNB와 상세 탭의 기준 데이터입니다.
- `src/data/homeContent.js`: 메인 로고/영상/파트너/뉴스 데이터와 공통 asset 모음입니다.
- `src/data/order.json`: 사업실적 단일 원본 데이터입니다.
- `src/data/companyData.js`: 회사소개 상세 콘텐츠와 인증/면허 데이터입니다.
- `src/data/recruitData.js`: 채용 직무, 인사제도, 채용 프로세스 데이터입니다.
- `src/data/news.json`, `src/data/society.json`: 홍보센터와 메인 NEWS의 원본 데이터입니다.

## 컴포넌트 구조

- 공통: `Header`, `Footer`, `Button`, `DetailHero`, `DetailTabs`, `DetailTitle`, `ArticleDirectory`
- 메인: `Hero`, `PartnerStrip`, `ProjectSection`, `NewsSection`, `ESGBanner`
- 상세: `CompanyPage`, `ProjectDetailPage`, `PromotionPage`, `ESGPage`, `RecruitPage`
- 채용 하위: `src/components/recruit/*Intro.jsx`

## 데이터 흐름

메인 NEWS와 홍보센터 NEWS는 모두 `featuredNews`를 사용합니다. 이 값은 `news.json`과 `society.json`을 합치고, 로컬 이미지 모듈을 붙인 뒤 날짜순으로 정렬합니다.

사업실적 상세는 `order.json`을 단일 원본으로 사용합니다. 컴포넌트 내부에서 카테고리, 권역, 이미지, 정렬값을 계산해 필터와 페이지네이션을 구성합니다.

## 스타일 구조

`src/styles/index.css`가 CSS 파일을 한 번에 import합니다.

- `common.css`: reset, token, header, footer, 공통 버튼/상세 탭
- `main.css`: Hero, 파트너, ESG 메인 배너
- `projects.css`: 메인 사업실적 섹션과 사업실적 상세
- `promotion.css`: 메인 NEWS와 홍보센터 상세
- `esg.css`: ESG 상세
- `company.css`: 회사소개 상세
- `recruit.css`: 인재채용 상세

## 운영 특성

- 정적 호스팅 기준입니다.
- `vite.config.js`의 `base: './'` 때문에 상대 경로 배포가 가능합니다.
- OpenStreetMap iframe만 외부 embed로 사용합니다.
- 빌드 산출물 `dist/`와 설치 폴더 `node_modules/`는 Git 대상이 아닙니다.
