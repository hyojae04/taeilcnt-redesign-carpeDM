# Design Guide

## 목표

태일씨앤티 홈페이지는 전문건설사의 신뢰도, 현장 수행력, 파트너십, 채용/ESG 콘텐츠 접근성을 보여주는 정적 웹사이트입니다. 과한 장식보다 실제 현장 이미지, 선명한 타이포그래피, 안정적인 섹션 리듬을 우선합니다.

## 디자인 토큰

- Primary Forest: `#2f7a5f`
- Deep Forest: `#0f1f17`
- Neutral Text: `#111110`
- Muted Text: `#7d7b6e`
- Background: `#ffffff`
- Soft Background: `#f7faf8`, `#f0eee8`
- Shadow: `--shadow-card`
- Content width: `--content`

## 타이포그래피

- 한글 본문: Pretendard
- 영문/숫자 강조: Inter
- 큰 제목은 650~900 weight를 사용합니다.
- compact UI 내부에서는 hero급 크기를 쓰지 않고, 섹션/카드 맥락에 맞는 크기를 유지합니다.

## Header

- 데스크톱은 Hero 위 overlay 형태입니다.
- hover/focus 상태에서 밝은 배경과 컬러 로고로 전환합니다.
- 메가 메뉴는 `navItems`의 5개 메인 메뉴를 기준으로 컬럼을 맞춥니다.
- 사업실적 메가 메뉴는 `공사수주 현황` hover/focus 시 주택, 업무시설, 교육/의료, 플랜트, 초고층, 판매시설, 기타 하위 링크가 slide/fade로 나타납니다.
- 모바일은 우측 메뉴 버튼으로 fixed 패널을 엽니다.

## Hero

- 메인 Hero는 `main-hero-video.mp4`를 사용합니다.
- 텍스트는 왼쪽 배치이고, 핵심 단어는 outline text로 강조합니다.
- 첫 화면에서 실제 현장감이 보이도록 카드를 덧씌우지 않습니다.

## 상세 페이지

- 공통 상세 Hero는 `DetailHero`를 사용합니다.
- 상세 Hero 높이는 300px이며, 타이틀은 중앙 정렬합니다.
- 사업실적, 홍보센터, ESG경영, 인재채용 상세 Hero는 상하 서브 텍스트 없이 메인 타이틀만 노출하고 `font-weight: 600`을 사용합니다.
- 상세 Hero 배경 이미지는 별도 오버레이나 filter 색 보정 없이 원본 톤을 사용합니다.
- 회사소개, 사업실적, 홍보센터, 인재채용의 서브 nav는 `DetailTabs`와 `.detail-tabs` 스타일을 공유합니다.

## 카드와 리스트

- 카드 radius는 최대 8px를 기준으로 합니다.
- 반복 콘텐츠만 카드로 표현합니다.
- 사업실적 상세 카드는 프로젝트 메타데이터를 `dl` 구조로 보여줍니다.
- NEWS 카드는 이미지, 카테고리, 제목, 날짜만 간결하게 노출합니다.

## 반응형 기준

- `1180px`, `900px`, `580px` 중심으로 breakpoint를 둡니다.
- 모바일에서는 탭과 카드 레일이 가로 스크롤 또는 단일 컬럼으로 전환됩니다.
- 고정 포맷 UI는 이미지 높이와 grid track을 명시해 레이아웃 흔들림을 줄입니다.

## 접근성과 상호작용

- 주요 nav와 탭에는 `aria-label`을 둡니다.
- 장식 이미지는 `alt=""`와 `aria-hidden="true"`를 사용합니다.
- 메뉴 hover뿐 아니라 focus-within 상태도 같은 흐름을 따릅니다.
- reduced motion 환경에서는 scroll fade transition을 끕니다.
