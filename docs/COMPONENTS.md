# 주요 컴포넌트 가이드 (Components)

이 프로젝트는 Vite/React 19 기반으로 빌드되어 있으며, 서버 로직이 없는 정적 SPA(Single Page Application) 형태로 작동합니다. 각 서브 페이지 및 공통 요소는 컴포넌트 단위로 분할하여 관리되고 있습니다.

---

## 1. 공통 컴포넌트 (Common Components)

### 📂 [DetailTabs.jsx](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/src/components/DetailTabs.jsx)
- **역할**: 회사소개, 사업실적, 홍보센터, ESG경영, 인재채용 등 각 대메뉴 아래의 서브 탭 이동을 지원하는 공통 탭 바 컴포넌트입니다.
- **모바일 대응**:
  - 모바일 뷰포트에서 가로 스크롤을 원활하게 지원합니다.
  - 활성화(is-active) 상태의 밑줄 길이를 연장하여 탭 선택 직관성을 향상했습니다.

### 📂 [DetailTitle.jsx](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/src/components/DetailTitle.jsx)
- **역할**: 각 서브 페이지와 섹션의 일관성 있는 상단 헤더 타이틀을 렌더링하는 공통 컴포넌트입니다.

### 📂 [Pagination.jsx](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/src/components/Pagination.jsx)
- **역할**: 기사 리스트 및 사업실적 그리드에서 사용되는 공통 페이지네이션 컴포넌트입니다.

### 📂 [EmptyState.jsx](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/src/components/EmptyState.jsx)
- **역할**: 검색어 필터링 결과가 없거나 데이터가 로드되지 않았을 때 표시하는 공통 빈 화면 상태 관리 컴포넌트입니다.

---

## 2. 홍보센터 & 사회공헌 컴포넌트 (News & Social Directory)

### 📂 [ArticleDirectory.jsx](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/src/components/ArticleDirectory.jsx)
- **역할**: 뉴스(`news`) 및 사회공헌(`social`) 기사 목록을 렌더링하고 검색, 카테고리 필터링을 총괄하는 코어 컴포넌트입니다.
- **핵심 로직**:
  - PC 환경에서는 좌측 고정 칼럼(공지사항 또는 사회공헌)과 우측 카테고리별 섹션을 나누어 렌더링합니다.
  - 각각의 카테고리는 `<div className="article-split-right-section" data-category={category}>`와 같이 `data-category` 속성을 부여하여 CSS에서 개별 레이아웃을 타게팅할 수 있도록 설계했습니다.
- **모바일 대응 & 개편**:
  - **드롭다운 전환**: 모바일(900px 이하)에서는 기둥형 카테고리 탭 버튼 대신, 공간을 절약하는 **select 드롭다운 필터**로 대체 렌더링됩니다. (`.article-category-select-wrap` 활성화)
  - **카테고리별 레이아웃 미세 분기** (`promotion.css` 연동):
    - `공지사항` / `사회공헌` / `기타` / `수상` / `기부` ➡️ **가로 리스트형 레이아웃**
    - `행사소식` / `봉사활동` ➡️ **1열 카드형 레이아웃**
    - `현장소식` / `교육` ➡️ **2열 소형 카드 그리드 레이아웃**

### 📂 [ArticleDetailPage.jsx](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/src/components/ArticleDetailPage.jsx)
- **역할**: 뉴스 및 사회공헌 기사 클릭 시 열리는 상세 보기 컴포넌트입니다. 본문 HTML 렌더링과 이전 글/다음 글 이동 링크를 계산합니다.

---

## 3. 인재채용 하위 컴포넌트 (Recruit Components)

### 📂 [RecruitGuideIntro.jsx](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/src/components/recruit/RecruitGuideIntro.jsx)
- **역할**: 채용절차 및 직무소개를 다루는 핵심 컴포넌트입니다.
- **모바일 대응 & 개편**:
  - **채용절차(circles-flow) 개편**: 모바일(900px 이하) 환경에서 가로로 길게 배치되던 서클 단계를 **왼쪽 정렬된 세로형 타임라인**으로 정렬 변경했습니다. 
  - **아이콘-텍스트 갭**: 모바일 가독성을 위해 아이콘(서클)과 텍스트 간격을 `24px`로 넉넉하게 확장했습니다.
  - **연결선(Arrow) 정렬**: 서브 단계 화살표를 90도 회전(`rotate(90deg)`)하여 세로 정렬하고, 서클 중심(30px 위치)에 맞춰 정확하게 마진을 정렬했습니다 (`margin-left: 18px`).
  - **직무소개 탭**: 모바일에서 가로 탭 버튼을 숨기고 **select 드롭다운 필터**로 선택하여 직무 상세내용이 전환되도록 리팩토링했습니다.

---

## 4. 페이지 구성 컴포넌트 (Page Panels)

- **`CompanyPage.jsx`**: 경영이념, 연혁, 조직도, 오시는길 탭을 렌더링합니다. (모바일 연혁 이미지의 radius 삭제 및 너비 100% 꽉 차게 수정, 이미지-글자 높이 비례 최적화 적용)
- **`ProjectDetailPage.jsx`**: 사업실적 필터 및 카드 렌더링 컴포넌트입니다.
- **`PromotionPage.jsx`**: 홍보센터(뉴스, 유튜브) 통합 페이지 렌더러입니다.
- **`ESGPage.jsx`**: ESG경영방침 및 사회공헌 디렉토리를 래핑하는 최상위 페이지 패널입니다.
- **`RecruitPage.jsx`**: 채용안내, 인사/복리후생 통합 렌더러입니다. (모바일 2열 복리후생 그리드 개편 반영)
