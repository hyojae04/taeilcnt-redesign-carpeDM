# Content Map

## 메인 화면

- `Header`: `src/components/Header.jsx`, 메뉴 데이터는 `src/data/navigation.js`
- `Hero`: `src/components/Hero.jsx`, 영상/포스터는 `src/data/homeContent.js`의 `assets`
- `PartnerStrip`: `src/components/PartnerStrip.jsx`, 파트너 로고는 `partners`
- `ProjectSection`: `src/components/ProjectSection.jsx`, 주요 사업 분야 3개를 직접 정의
- `NewsSection`: `src/components/NewsSection.jsx`, `featuredNews`를 순환 카드로 노출
- `ESGBanner`: `src/components/ESGBanner.jsx`, ESG 카드 데이터는 같은 파일의 `esgCards`
- `Footer`: `src/components/Footer.jsx`, 사이트맵은 `navItems`
- `ArticleDirectory`: `src/components/ArticleDirectory.jsx`, NEWS와 사회공헌 상세의 추천 콘텐츠/검색/목록/더보기 공통 UI

## 회사소개

파일: `src/components/CompanyPage.jsx`

데이터: `src/data/companyData.js`

- 인사말: `greetingParagraphs`, `companyAssets.greetingImage`
- 경영이념: `companyValues`
- 회사연혁: `historyGroups`
- 주거래 시공사: `partners`
- 업/면허 및 인증: `licenseItems`, `certificationItems`
- 찾아오시는 길: `locationInfo`, OpenStreetMap iframe

## 사업실적

파일: `src/components/ProjectDetailPage.jsx`

데이터: `src/data/order.json`

- 카테고리는 `categoryRules`로 프로젝트 텍스트에서 추론합니다.
- 지역은 주소 기반 `getRegion`에서 계산합니다.
- 이미지 로딩은 `import.meta.glob('../assets/images/order/*')`를 사용합니다.
- 상세 탭은 `src/data/navigation.js`의 `projectTabs`에서 파생합니다.
- 메가 메뉴에서는 주택, 업무시설, 교육/의료, 플랜트, 초고층, 판매시설, 기타가 `공사수주 현황`의 하위 뎁스로 표시됩니다.
- `#project-map`은 실제 지도 API가 아니라 지역별 분포를 시각화한 패널입니다.

## 홍보센터

파일: `src/components/PromotionPage.jsx`

데이터: `src/data/homeContent.js`의 `featuredNews`

- NEWS 탭은 `news.json` 181건만 사용합니다.
- NEWS 탭의 목록 UI는 `ArticleDirectory`를 사용합니다.
- 유튜브 탭은 현재 정적 샘플 데이터 `youtubeItems`를 사용합니다.
- 카드 이미지는 로컬 `src/assets/images/news`, `src/assets/images/society`에서 가져옵니다.

## ESG

파일: `src/components/ESGPage.jsx`

데이터: `src/components/ESGBanner.jsx`의 `esgCards`, `src/data/homeContent.js`의 `assets.esgImage`, `featuredNews`

- `#esg`: 메인 ESG 배너와 같은 ESG 카드 데이터를 공유합니다.
- `#esg-social`: `society.json` 31건만 `featuredNews`에서 필터링해 `ArticleDirectory` 목록 UI로 노출합니다.
- 상세 탭은 `src/data/navigation.js`의 `esgTabs`에서 파생합니다.

## 인재채용

파일: `src/components/RecruitPage.jsx`

데이터: `src/data/recruitData.js`, `src/data/recruitBenefitsData.js`, `src/data/recruitFAQData.js`

- 직무소개: `RecruitJobIntro`
- 인사제도: `RecruitSystemIntro`
- 채용가이드: `RecruitGuideIntro`
- 복리후생: `RecruitBenefitsIntro`
- 채용FAQ: `RecruitFAQIntro`

## 수정 위치 빠른 찾기

- 메뉴 추가/삭제: `src/data/navigation.js`
- 메인 뉴스 노출 기준: `src/data/homeContent.js`
- 사업실적 원본 수정: `src/data/order.json`
- 채용 문구 수정: `src/data/recruitData.js`
- 스타일 토큰 수정: `src/styles/common.css`
