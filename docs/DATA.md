# 정적 데이터 가이드 (Data)

이 프로젝트는 정적 호스팅을 위해 데이터베이스를 사용하는 대신, `src/data/` 폴더 내의 정적 JSON 및 JS 데이터 모듈을 데이터 원본으로 활용합니다. 

새로운 콘텐츠를 추가하거나 기존 내용을 수정할 때는 컴포넌트 JSX 대신 이 데이터 파일들을 가이드에 따라 수정해야 합니다.

---

## 1. 데이터 파일 분류 및 역할

### 📂 [news.json](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/src/data/news.json) & [society.json](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/src/data/society.json)
- **역할**: 메인 화면의 뉴스 섹션 및 홍보센터(뉴스/사회공헌) 상세 기사의 원본 목록입니다.
- **스키마 구조**:
```json
[
  {
    "id": "news-01",                     // 고유 ID (기사 구분용)
    "title": "[행행소식] 취임식 거행",       // 기사 제목 (대괄호 카테고리는 렌더링 시 자동 파싱됨)
    "category": "행사소식",                // 카테고리 필터값
    "date": "2025.12.09",                // 게시일 (YYYY.MM.DD 포맷 권장)
    "summary": "김경수 대표님 취임...",     // 목록 썸네일 노출용 요약글
    "contentText": "본문 텍스트 내용...",    // 검색 타겟 및 일반 본문용
    "contentHtml": "<p>상세 내용 HTML</p>", // 상세 페이지 본문 영역에 직접 마운트되는 HTML
    "mainImage": "../assets/images/...", // 메인 썸네일 이미지의 경로
    "images": [                          // 본문 내에 들어가는 서브 이미지 정보
      {
        "role": "content",
        "image": "../assets/images/news/news-01-02.webp",
        "assetPath": "src/assets/images/news/news-01-02.webp"
      }
    ]
  }
]
```
- **정리 규칙**:
  1. 기사가 추가되면 항상 리스트 최상단(배열의 맨 처음)에 삽입합니다.
  2. 기사 본문에 이미지가 들어갈 경우, 이미지를 `src/assets/images/news/` 혹은 `society/` 경로에 저장하고 WebP 규격을 유지해야 합니다.

---

### 📂 [order.json](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/src/data/order.json)
- **역할**: 회사 "사업실적" 화면에서 사용되는 유일한 실적 원본 파일입니다.
- **스키마 구조**:
```json
[
  {
    "id": "order-01",
    "title": "안양 호계동 지식산업센터",
    "category": "지식산업센터",           // 필터링 카테고리 (지식산업센터, 업무/상업시설 등)
    "location": "수도권",                // 권역 필터값 (수도권, 강원/영남 등)
    "isFeatured": true,                 // 메인 화면 포트폴리오 노출 여부
    "image": "../assets/images/order/order-01.webp", // 실적 대표 이미지
    "details": [                        // 실적 상세 스펙 표 렌더링용 배열
      { "name": "발주처", "value": "태영건설" },
      { "name": "공사기간", "value": "2024.01 - 2025.06" }
    ]
  }
]
```
- **정리 규칙**:
  - 카테고리와 권역은 컴포넌트 내에서 중복값을 제거한 뒤 필터 목록으로 자동 바인딩하므로 정확한 텍스트 기입이 요구됩니다.

---

### 📂 [companyData.js](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/src/data/companyData.js)
- **역할**: 회사소개 페이지의 정적 텍스트 정보(연혁, 인증 및 특허 면허 리스트, 조직도 구성도)를 정의합니다.
- **정리 규칙**:
  - `licenses` 배열에 인증 마크나 신규 특허를 추가할 때, 로컬 이미지의 WebP asset을 생성하고 `documentImage` 또는 `documentUrl` 속성에 매핑합니다.

---

### 📂 [recruitData.js](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/src/data/recruitData.js)
- **역할**: 채용 절차(가이드 단계), 직무별 소개(담당업무, 자격요건, 우대사항), 복리후생 카드 상세 정보를 정의합니다.
- **정리 규칙**:
  - 복리후생 카드 추가 시 아이콘은 Lucide React에서 제공하는 SVG 래퍼를 매핑합니다.
  - 모바일 그리드 2열 뷰 변경에 따라 복리후생 설명문구는 카드 내에서 `p` 태그 높이가 유동적으로 대칭될 수 있도록 글자 수를 균일하게(2~3줄 내외) 유지하는 것을 권장합니다.

---

### 📂 [navigation.js](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/src/data/navigation.js)
- **역할**: 사이트 전체의 GNB 메뉴명과 해시 라우트 링크, 서브 상세 탭 그룹을 구조화해 두는 라우팅 지도입니다.

---

### 📂 [homeContent.js](file:///Users/yanghyojae/Downloads/taeilcnt-redesign/src/data/homeContent.js)
- **역할**: 메인 화면의 정적 정보와 `news.json`/`society.json` 데이터를 조합하여 로컬 자산(glob)과 매핑하고, 정렬 및 사회공헌 카테고리 재분류(`reclassifySocietyCategory`)를 총괄하는 데이터 브릿지입니다.
- **정리 규칙**:
  - 사회공헌 기사의 경우, 기부나 유엔난민기구 등 특정 텍스트를 기부/봉사로 그룹핑하는 정규식 매핑 로직이 들어 있으므로 신규 카테고리 기입 시 해당 파일의 `reclassifySocietyCategory` 함수 정규식을 참고해야 합니다.
