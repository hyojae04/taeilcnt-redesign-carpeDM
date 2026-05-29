import { useEffect, useMemo, useState } from 'react';
import DetailHero from './DetailHero.jsx';
import DetailTabs from './DetailTabs.jsx';
import DetailTitle from './DetailTitle.jsx';
import ActionRow from './ActionRow.jsx';
import Button from './Button.jsx';
import EmptyState from './EmptyState.jsx';
import Pagination from './Pagination.jsx';
import ProjectMapPanel from './ProjectMapPanel.jsx';
import { assets } from '../data/homeContent.js';
import { projectTabs, projectCategoryTabs } from '../data/navigation.js';
import orderData from '../data/order.json';
import focusHousingImage from '../assets/images/order/focus-housing.webp';
import focusOfficeImage from '../assets/images/order/focus-office.webp';
import focusEducationImage from '../assets/images/order/focus-education.webp';
import focusPlantImage from '../assets/images/order/focus-plant.webp';
import focusRetailImage from '../assets/images/order/focus-retail.webp';
import focusHighriseImage from '../assets/images/order/focus-highrise.webp';
import focusEtcImage from '../assets/images/order/focus-etc.webp';
import projectHeroBg from '../assets/images/projects/project-hero-bg.webp';

const orderImageModules = import.meta.glob('../assets/images/order/*', {
  eager: true,
  import: 'default',
});

const categoryMeta = {
  all: {
    title: '공사수주현황',
    description: '실제 수주 데이터와 현장 정보를 기반으로 태일씨앤티의 주요 사업실적을 정리했습니다.',
  },
  housing: {
    title: '주택',
    description: '공동주택과 주거시설 현장에서 축적한 안정적인 시공 역량을 소개합니다.',
  },
  office: {
    title: '업무시설',
    description: '업무시설의 가치를 높이는 철저한 품질관리와 현장 대응력을 보여드립니다.',
  },
  education: {
    title: '교육/의료',
    description: '교육·의료 시설의 안전 기준과 사용성을 고려한 시공 사례를 확인하세요.',
  },
  plant: {
    title: '플랜트',
    description: '산업시설과 특수 현장에 필요한 정밀한 공정 수행 경험을 담았습니다.',
  },
  highrise: {
    title: '초고층',
    description: '고난도 구조물과 대형 현장 수행 경험을 통해 쌓아온 기술력을 소개합니다.',
  },
  retail: {
    title: '판매시설',
    description: '상업시설과 복합시설의 일정, 품질, 안전을 균형 있게 관리한 사례입니다.',
  },
  etc: {
    title: '기타',
    description: '다양한 유형의 현장에서 확장해 온 태일씨앤티의 프로젝트 경험입니다.',
  },
  map: {
    title: 'Project Map',
    description: '지역별 프로젝트 분포와 대표 현장을 한눈에 확인할 수 있습니다.',
  },
  capability: {
    title: '건설시공능력',
    description: '철저한 신용등급과 다년간 축적한 기술 평가를 바탕으로 입증된 태일씨앤티의 종합 시공 능력입니다.',
  },
};

/* Top-level detail-tabs: 공사수주현황 / 프로젝트맵 / 건설시공능력 */
const tabMap = [
  { ...projectTabs[0], key: 'all', label: '공사수주현황' },
  { ...projectTabs[1], key: 'map' },
  { ...projectTabs[2], key: 'capability' },
].filter((tab) => tab.href);

/* Category sub-tabs for the business rail navigation */
const categoryKeys = ['housing', 'office', 'education', 'plant', 'highrise', 'retail', 'etc'];
const categoryTabMap = projectCategoryTabs.map((tab, i) => ({
  ...tab,
  key: categoryKeys[i],
}));

/* Combined lookup: top-level + category tabs for hash routing */
const allRoutableTabs = [
  ...tabMap,
  ...categoryTabMap,
];

const categoryRules = [
  ['housing', /주택|공동주택|아파트|주거|주상복합|오피스텔|연무동|한신더휴|푸르지오/i],
  ['office', /업무|사옥|오피스|센터|RDI|NEXT|Cluster|클러스터|지식산업|온라인센터|메티컬|비즈밸리/i],
  ['education', /교육|의료|병원|학교|대학교|캠퍼스|연구|메디컬/i],
  ['plant', /플랜트|공장|발전|변전|산업|물류|클린룸|공동구|OBL|fab/i],
  ['highrise', /초고층|고층|타워|tower|스카이/i],
  ['retail', /판매|상업|쇼핑|마트|호텔|리테일|Parnas|파르나스/i],
];

const cleanValue = (value) => {
  if (!value || value === '.') return '확인중';
  return value;
};

const toAssetModuleKey = (assetPath = '') => assetPath.replace(/^src\/assets\/images\/order\//, '../assets/images/order/');

const getOrderImage = (order) =>
  orderImageModules[toAssetModuleKey(order.mainAssetPath)] ||
  orderImageModules[toAssetModuleKey(order.listAssetPath)] ||
  orderImageModules[toAssetModuleKey(order.assetPath)] ||
  assets.projectBackdrop;

const getOrderThumbnail = (order) => {
  const mainPath = order.mainAssetPath || order.listAssetPath || order.assetPath || '';
  const thumbPath = mainPath.replace(/\.webp$/i, '-thumb.webp');
  return orderImageModules[toAssetModuleKey(thumbPath)] || getOrderImage(order);
};

const getOrderGalleryImage = (image = {}) =>
  orderImageModules[toAssetModuleKey(image.assetPath)] ||
  orderImageModules[toAssetModuleKey(image.image)] ||
  image.resolvedUrl ||
  image.remoteUrl;

const inferCategory = (order) => {
  const text = [order.title, order.detailTitle, order.type, order.address, order.client, order.contractor].join(' ');
  const matched = categoryRules.find(([, rule]) => rule.test(text));
  return matched?.[0] || 'etc';
};

const getRegion = (address = '') => {
  if (/서울/.test(address)) return '서울';
  if (/경기|용인|수원|화성|평택|안산|남양주|고양|성남/.test(address)) return '경기';
  if (/인천/.test(address)) return '인천';
  if (/부산/.test(address)) return '부산';
  if (/세종/.test(address)) return '세종';
  if (/충청|충북|충남|대전/.test(address)) return '충청';
  if (/전라|전북|전남|광주/.test(address)) return '호남';
  if (/경상|경북|경남|대구|울산/.test(address)) return '영남';
  if (/강원/.test(address)) return '강원';
  if (/제주/.test(address)) return '제주';
  return '기타';
};

const toDateValue = (value = '') => Number(value.replace(/\D/g, '').slice(0, 8)) || 0;

const projects = orderData
  .map((order) => ({
    ...order,
    category: inferCategory(order),
    image: getOrderImage(order),
    thumbnail: getOrderThumbnail(order),
    region: getRegion(order.address),
  }))
  .sort((a, b) => toDateValue(b.constructionPeriod) - toDateValue(a.constructionPeriod));

const statusOptions = ['전체', '진행', '완료'];
const pageSize = 6;
const numberFormatter = new Intl.NumberFormat('ko-KR');
const getProjectDetailHref = (project) => `#projects/${project.id}`;
const getProjectDetailId = (hash = '') => {
  const match = hash.match(/^#projects\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : '';
};
const getCategoryLabel = (key) => categoryTabMap.find((tab) => tab.key === key)?.label || categoryMeta[key]?.title || '기타';
const getCategoryHref = (key) => categoryTabMap.find((tab) => tab.key === key)?.href || '#projects';
const businessRailImages = {
  housing: focusHousingImage,
  office: focusOfficeImage,
  education: focusEducationImage,
  plant: focusPlantImage,
  highrise: focusHighriseImage,
  retail: focusRetailImage,
  etc: focusEtcImage,
};
const capabilityYears = [
  {
    year: '2024',
    rows: [
      { industry: '철근·콘크리트', registrationNo: '92-서울-10-440', value: '66,974,298', localRank: '35 / 573', nationalRank: '61 / 12,463' },
      { industry: '비계구조물', registrationNo: '관악-14-06-01', value: '9,850,873', localRank: '98 / 639', nationalRank: '216 / 3,960' },
      { industry: '습식방수', registrationNo: '관악-14-03-01', value: '9,850,873', localRank: '138 / 617', nationalRank: '249 / 2,956' },
    ],
  },
  {
    year: '2021',
    rows: [
      { industry: '철근·콘크리트', registrationNo: '92-서울-10-440', value: '66,974,298', localRank: '35 / 573', nationalRank: '61 / 12,463' },
      { industry: '비계구조물', registrationNo: '관악-14-06-01', value: '9,850,873', localRank: '98 / 639', nationalRank: '216 / 3,960' },
      { industry: '습식방수', registrationNo: '관악-14-03-01', value: '9,850,873', localRank: '138 / 617', nationalRank: '249 / 2,956' },
    ],
  },
  {
    year: '2020',
    rows: [
      { industry: '철근·콘크리트', registrationNo: '92-서울-10-440', value: '67,603,368', localRank: '38 / 577', nationalRank: '64 / 11,891' },
      { industry: '비계구조물', registrationNo: '관악-14-06-01', value: '9,645,623', localRank: '96 / 592', nationalRank: '218 / 3,594' },
      { industry: '습식방수', registrationNo: '관악-14-03-01', value: '9,645,623', localRank: '137 / 602', nationalRank: '261 / 2,766' },
    ],
  },
  {
    year: '2019',
    rows: [
      { industry: '철근·콘크리트', registrationNo: '92-서울-10-440', value: '71,304,462', localRank: '30 / 578', nationalRank: '50 / 11,365' },
      { industry: '비계구조물', registrationNo: '관악-14-06-01', value: '11,194,513', localRank: '80 / 554', nationalRank: '155 / 3,270' },
      { industry: '습식방수', registrationNo: '관악-14-03-01', value: '11,194,513', localRank: '106 / 571', nationalRank: '186 / 2,517' },
    ],
  },
  {
    year: '2018',
    rows: [
      { industry: '철근·콘크리트', registrationNo: '92-서울-10-440', value: '74,064,478', localRank: '27 / 586', nationalRank: '44 / 11,136' },
      { industry: '비계구조물', registrationNo: '관악-14-06-01', value: '12,315,674', localRank: '71 / 525', nationalRank: '131 / 3,092' },
      { industry: '습식방수', registrationNo: '관악-14-03-01', value: '12,315,674', localRank: '83 / 558', nationalRank: '144 / 2,362' },
    ],
  },
  {
    year: '2017',
    rows: [
      { industry: '철근·콘크리트', registrationNo: '92-서울-10-440', value: '58,159,862', localRank: '28 / 581', nationalRank: '48 / 11,122' },
      { industry: '비계구조물', registrationNo: '관악-14-06-01', value: '10,761,075', localRank: '63 / 522', nationalRank: '129 / 2,885' },
      { industry: '습식방수', registrationNo: '관악-14-03-01', value: '10,761,075', localRank: '79 / 532', nationalRank: '137 / 2,324' },
    ],
  },
  {
    year: '2016',
    rows: [
      { industry: '철근·콘크리트', registrationNo: '92-서울-10-440', value: '34,128,227', localRank: '50 / 585', nationalRank: '100 / 11,250' },
      { industry: '비계구조물', registrationNo: '관악-14-06-01', value: '8,651,575', localRank: '73 / 488', nationalRank: '166 / 2,706' },
      { industry: '미방조적', registrationNo: '관악-14-03-01', value: '8,651,575', localRank: '103 / 538', nationalRank: '171 / 2,168' },
    ],
  },
  {
    year: '2015',
    rows: [
      { industry: '철근·콘크리트', registrationNo: '92-서울-10-440', value: '14,960,049', localRank: '109 / 612', nationalRank: '263 / 11,582' },
      { industry: '비계구조물', registrationNo: '관악-14-06-01', value: '5,856,429', localRank: '106 / 503', nationalRank: '244 / 2,644' },
      { industry: '미방조적', registrationNo: '관악-14-03-01', value: '5,856,429', localRank: '147 / 548', nationalRank: '261 / 2,112' },
    ],
  },
];

function ProjectMetric({ eyebrow, label, value }) {
  return (
    <article className="project-metric">
      <p>{eyebrow}</p>
      <strong>
        {numberFormatter.format(value)}
      </strong>
      <span>{label}</span>
    </article>
  );
}

function ProjectStats({ activeKey, items }) {
  const ongoing = items.filter((item) => item.status === '진행').length;
  const regions = new Set(items.map((item) => item.region)).size;
  const partners = new Set(items.map((item) => cleanValue(item.contractor)).filter((item) => item !== '확인중')).size;
  const businessAreas = activeKey === 'all' ? categoryTabMap.length : 1;

  return (
    <div className="project-stats-grid" aria-label="사업실적 요약">
      <ProjectMetric eyebrow="PROJECTS" label="누적 수행 프로젝트" value={items.length} />
      <ProjectMetric eyebrow="BUSINESS AREAS" label="주요 사업 분야" value={businessAreas} />
      <ProjectMetric eyebrow="REGIONS" label="전국 수행 권역" value={regions} />
      <ProjectMetric eyebrow={activeKey === 'all' ? 'ONGOING' : 'PARTNERS'} label={activeKey === 'all' ? '진행 중 프로젝트' : '주요 협력사'} value={activeKey === 'all' ? ongoing : partners} />
    </div>
  );
}

const businessAreaItems = [
  {
    key: 'housing',
    label: '주택',
    engLabel: 'HOUSING',
    href: '#projects-housing',
    image: focusHousingImage
  },
  {
    key: 'office',
    label: '업무시설',
    engLabel: 'OFFICE',
    href: '#projects-office',
    image: focusOfficeImage
  },
  {
    key: 'education',
    label: '교육/의료',
    engLabel: 'EDUCATION / MEDICAL',
    href: '#projects-education',
    image: focusEducationImage
  },
  {
    key: 'plant',
    label: '플랜트',
    engLabel: 'PLANT',
    href: '#projects-plant',
    image: focusPlantImage
  },
  {
    key: 'highrise',
    label: '초고층',
    engLabel: 'HIGH-RISE',
    href: '#projects-highrise',
    image: focusHighriseImage
  },
  {
    key: 'retail',
    label: '판매시설',
    engLabel: 'COMMERCIAL',
    href: '#projects-retail',
    image: focusRetailImage
  },
  {
    key: 'etc',
    label: '기타',
    engLabel: 'ETC',
    href: '#projects-etc',
    image: focusEtcImage
  }
];

function BusinessAreaRail() {
  return (
    <section className="project-business-rail">
      <span className="section-label">사업분야</span>
      <div className="business-rail-grid">
        {businessAreaItems.map((item) => (
          <a href={item.href} key={item.key} className="business-rail-card">
            <div className="business-card-image-wrap">
              <img className="media-cover media-cover--zoom" src={item.image} alt="" aria-hidden="true" />
            </div>
            <div className="business-card-overlay"></div>
            <div className="business-card-content">
              <h3>{item.label}</h3>
              <span className="business-card-eng">{item.engLabel}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function ProjectFilterBar({ filters, regions, onChange, onReset }) {
  return (
    <div className="project-filter-bar">
      <label>
        <span>지역</span>
        <select value={filters.region} onChange={(event) => onChange({ region: event.target.value })}>
          <option value="전체">전체 지역</option>
          {regions.map((region) => (
            <option value={region} key={region}>
              {region}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>상태</span>
        <select value={filters.status} onChange={(event) => onChange({ status: event.target.value })}>
          {statusOptions.map((status) => (
            <option value={status} key={status}>
              {status}
            </option>
          ))}
        </select>
      </label>
      <label className="project-search-field">
        <span>검색</span>
        <input
          type="search"
          value={filters.query}
          onChange={(event) => onChange({ query: event.target.value })}
          placeholder="프로젝트명, 시공사 검색"
        />
      </label>
      <button type="button" onClick={onReset}>
        초기화
      </button>
    </div>
  );
}

function ProjectDetailCard({ project }) {
  return (
    <a
      href={getProjectDetailHref(project)}
      className="project-detail-card"
      aria-label={`${project.title} 상세 보기`}
    >
      <div className="project-detail-card-media">
        <img className="media-cover" src={project.thumbnail || project.image} alt={project.title} />
        <span>{cleanValue(project.status)}</span>
      </div>
      <div className="project-detail-card-body">
        <p>{project.region}</p>
        <h3>{project.title}</h3>
        <dl>
          <div>
            <dt>발주처</dt>
            <dd>{cleanValue(project.client)}</dd>
          </div>
          <div>
            <dt>시공사</dt>
            <dd>{cleanValue(project.contractor)}</dd>
          </div>
          <div>
            <dt>규모</dt>
            <dd>{cleanValue(project.scale)}</dd>
          </div>
          <div>
            <dt>공사기간</dt>
            <dd>{cleanValue(project.constructionPeriod)}</dd>
          </div>
        </dl>
      </div>
    </a>
  );
}

function ProjectOrderDetail({ project }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const categoryLabel = getCategoryLabel(project.category);
  const galleryImages = [
    project.image,
    ...(project.images || []).map(getOrderGalleryImage),
  ].filter(Boolean).filter((image, index, list) => list.indexOf(image) === index);
  const projectIndex = projects.findIndex((item) => item.id === project.id);
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const metaItems = [
    ['발주처', project.client],
    ['시공사', project.contractor],
    ['지역', project.region],
    ['주소', project.address],
    ['공사기간', project.constructionPeriod],
    ['규모', project.scale],
    ['공법', project.method],
    ['공사범위', project.scope],
    ['자재', project.materials],
  ]
    .map(([label, value]) => ({ label, value: cleanValue(value) }))
    .filter((item) => item.value !== '확인중');
  const hasMultipleImages = galleryImages.length > 1;

  useEffect(() => {
    setCurrentSlide(0);
  }, [project.id]);

  const changeSlide = (direction) => {
    setCurrentSlide((current) => {
      const nextSlide = current + direction;
      if (nextSlide < 0) return galleryImages.length - 1;
      if (nextSlide >= galleryImages.length) return 0;
      return nextSlide;
    });
  };

  return (
    <article className="project-order-detail scroll-fade is-visible">
      <div className="project-order-detail-layout">
        <div className="project-order-detail-media">
          <img className="media-cover" src={galleryImages[currentSlide] || project.image} alt={project.title} />
          <span>{cleanValue(project.status)}</span>
          {hasMultipleImages ? (
            <div className="project-order-slider-controls" aria-label="프로젝트 이미지 슬라이드">
              <button type="button" onClick={() => changeSlide(-1)} aria-label="이전 이미지">
                ‹
              </button>
              <p>{currentSlide + 1} / {galleryImages.length}</p>
              <button type="button" onClick={() => changeSlide(1)} aria-label="다음 이미지">
                ›
              </button>
            </div>
          ) : null}
        </div>
        <div className="project-order-detail-copy">
          <p>{categoryLabel} · {project.region}</p>
          <h3>{project.detailTitle || project.title}</h3>
          <dl>
            {metaItems.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
          <ActionRow className="action-row--start action-row--detail">
            <Button href={getCategoryHref(project.category)} variant="green" compact icon={false}>목록으로</Button>
            <Button href={getProjectDetailHref(nextProject)} variant="neutral" compact icon={false}>다음 공사수주</Button>
          </ActionRow>
        </div>
      </div>

      {galleryImages.length > 1 ? (
        <section className="project-order-gallery" aria-label="프로젝트 이미지 목록">
          <h3>프로젝트 이미지</h3>
          <div>
            {galleryImages.map((image, index) => (
              <button
                type="button"
                className={index === currentSlide ? 'is-active' : ''}
                onClick={() => setCurrentSlide(index)}
                aria-label={`${index + 1}번 이미지 보기`}
                key={image}
              >
                <img className="media-cover" src={image} alt={`${project.title} 이미지 ${index + 1}`} />
              </button>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}

function ProjectOrderNotFound() {
  return (
    <EmptyState
      action={<Button href="#projects" variant="green" compact icon={false}>공사수주현황으로 돌아가기</Button>}
      className="scroll-fade is-visible"
      title="프로젝트 정보를 찾을 수 없습니다."
      variant="panel"
    >
      목록에서 다시 프로젝트를 선택해 주세요.
    </EmptyState>
  );
}



function ProjectCapabilityPanel() {
  const latestYear = capabilityYears[0];
  const latestConcrete = latestYear.rows[0];
  const summaryStats = [
    { label: '최근 평가연도', value: latestYear.year, sub: '공식 페이지 기준', isFixed: true },
    { label: '철근·콘크리트 평가액', value: latestConcrete.value, sub: '단위: 천원' },
    { label: '철근·콘크리트 전국순위', value: `${latestConcrete.nationalRank.split('/')[0].trim()}위`, sub: `전국 ${latestConcrete.nationalRank.split('/')[1]?.trim() || '12,463'}개 업체 중` },
    { label: '평가 업종', value: `${latestYear.rows.length}개`, sub: latestYear.rows.map((row) => row.industry).join(' / '), isFixed: true },
  ];

  return (
    <div className="project-capability-panel">
      <section className="capability-overview scroll-fade" aria-label="최근 건설시공능력 요약">
        <div className="capability-overview-copy">
          <h3>
            공식 평가 데이터로 확인하는
            <br className="pc-only" />
            태일씨앤티의 시공 역량
          </h3>
          <p>
            원본 건설시공능력 페이지의 연도별 시공능력평가액과 순위 데이터를
            현재 사이트의 상세페이지 디자인 시스템에 맞춰 정리했습니다.
          </p>
        </div>
        <div className="capability-stats-grid">
          {summaryStats.map((stat) => (
            <div key={stat.label} className="capability-stat-card">
              <p>{stat.label}</p>
              <strong>{stat.value}</strong>
              <span>{stat.sub}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="capability-year-list" aria-label="연도별 건설시공능력">
        {capabilityYears.map((yearData) => (
          <article className="capability-year-card scroll-fade" key={yearData.year}>
            <header>
              <h3>{yearData.year}</h3>
              <span>단위: 천원</span>
            </header>
            <div className="responsive-table-scroll">
              <table className="capability-table">
                <thead>
                  <tr>
                    <th>업종</th>
                    <th>등록번호</th>
                    <th>시공능력평가액</th>
                    <th>지역순위</th>
                    <th>전국순위</th>
                  </tr>
                </thead>
                <tbody>
                  {yearData.rows.map((row) => (
                    <tr key={`${yearData.year}-${row.industry}`}>
                      <td data-label="업종">{row.industry}</td>
                      <td data-label="등록번호">{row.registrationNo}</td>
                      <td data-label="시공능력평가액" className="num-val">{row.value}</td>
                      <td data-label="지역순위">{row.localRank}</td>
                      <td data-label="전국순위" className="rank-val">{row.nationalRank}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default function ProjectDetailPage({ activeHash = '#projects' }) {
  const detailProjectId = getProjectDetailId(activeHash);
  const detailProject = projects.find((project) => project.id === detailProjectId);
  const isOrderDetail = Boolean(detailProjectId);
  const activeTab = allRoutableTabs.find((tab) => tab.href === activeHash) || tabMap[0];
  const isTopLevel = tabMap.some((tab) => tab.key === activeTab.key);
  const isMap = activeTab.key === 'map';
  const isCapability = activeTab.key === 'capability';
  const isCategory = categoryKeys.includes(activeTab.key);
  const [filters, setFilters] = useState({ query: '', region: '전체', status: '전체' });
  const [page, setPage] = useState(1);

  const categoryProjects = useMemo(() => {
    if (activeTab.key === 'all' || isMap) return projects;
    return projects.filter((project) => project.category === activeTab.key);
  }, [activeTab.key, isMap]);

  const regions = useMemo(
    () => Array.from(new Set(categoryProjects.map((project) => project.region))).sort(),
    [categoryProjects],
  );

  const filteredProjects = useMemo(() => {
    const query = filters.query.trim().toLowerCase();

    return categoryProjects.filter((project) => {
      const matchesRegion = filters.region === '전체' || project.region === filters.region;
      const matchesStatus = filters.status === '전체' || project.status === filters.status;
      const text = [project.title, project.client, project.contractor, project.address].join(' ').toLowerCase();
      const matchesQuery = !query || text.includes(query);

      return matchesRegion && matchesStatus && matchesQuery;
    });
  }, [categoryProjects, filters]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / pageSize));
  const visibleProjects = filteredProjects.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => {
    setFilters({ query: '', region: '전체', status: '전체' });
    setPage(1);
  }, [activeTab.key]);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  const updateFilters = (nextFilters) => setFilters((current) => ({ ...current, ...nextFilters }));
  const resetFilters = () => setFilters({ query: '', region: '전체', status: '전체' });
  const meta = detailProject ? { title: detailProject.detailTitle || detailProject.title } : categoryMeta[activeTab.key] || categoryMeta.all;
  /* For detail-tabs, highlight 공사수주현황 when any category sub-tab is active */
  const detailTabActiveHref = isCategory || isOrderDetail ? tabMap[0].href : activeTab.href;

  return (
    <main className="project-detail-page">
      <DetailHero
        breadcrumbs={[
          { label: '홈', href: '#top' },
          { label: '사업실적', href: '#projects' },
          ...(isCategory || isOrderDetail ? [{ label: '공사수주현황', href: '#projects' }] : []),
          ...(detailProject ? [{ label: detailProject.detailTitle || detailProject.title }] : [{ label: activeTab.label }]),
        ]}
        className="project-detail-hero"
        image={projectHeroBg}
        title="사업실적"
      />
      <DetailTabs activeHref={detailTabActiveHref} label="사업실적 메뉴" tabs={tabMap} />
      <section className="detail-content projects-detail-content">
        <DetailTitle>{meta.title}</DetailTitle>
        {isOrderDetail ? (
          detailProject ? <ProjectOrderDetail project={detailProject} /> : <ProjectOrderNotFound />
        ) : isMap ? (
          <ProjectMapPanel items={projects} />
        ) : isCapability ? (
          <ProjectCapabilityPanel />
        ) : (
          <>
            <ProjectStats activeKey={activeTab.key} items={categoryProjects} />
            <BusinessAreaRail />
            <ProjectFilterBar
              filters={filters}
              onChange={updateFilters}
              onReset={resetFilters}
              regions={regions}
            />
            <div className="project-card-grid" aria-live="polite">
              {visibleProjects.map((project) => (
                <ProjectDetailCard project={project} key={project.id} />
              ))}
            </div>
            <Pagination
              page={page}
              totalPages={totalPages}
              onPage={(nextPage) => {
                setPage(nextPage);
                document.querySelector('.projects-detail-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            />
          </>
        )}
      </section>
    </main>
  );
}
