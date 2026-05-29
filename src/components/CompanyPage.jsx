import { useState, useEffect } from 'react';
import { companyTabs } from '../data/navigation.js';
import { partners } from '../data/homeContent.js';
import DetailHero from './DetailHero.jsx';
import DetailTabs from './DetailTabs.jsx';
import DetailTitle from './DetailTitle.jsx';
import ActionRow from './ActionRow.jsx';
import Button from './Button.jsx';
import {
  BusIcon,
  CarIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PrinterIcon,
  SubwayIcon,
} from './icons.jsx';
import {
  certificationItems,
  companyAssets,
  companyDefaultHash,
  companyHistoryItems,
  companyValues,
  greetingParagraphs,
  licenseItems,
  locationInfo,
} from '../data/companyData.js';

const tabHashes = new Set(companyTabs.map((tab) => tab.href));
const getDocumentHref = (item) => item.documentImage || item.documentUrl;
const getDocumentPreview = (item) => item.documentImage || item.thumbnail;
const locationContactIcons = {
  주소: MapPinIcon,
  대표전화: PhoneIcon,
  팩스: PrinterIcon,
  이메일: MailIcon,
};
const transportItems = [
  {
    title: '지하철',
    icon: SubwayIcon,
    copy: ['7호선 가산디지털단지역 5번 출구 도보 5분 (약 300m)', '1호선/7호선 가산디지털단지역 5번 출구 도보 5분'],
  },
  {
    title: '버스',
    icon: BusIcon,
    copy: ['가산디지털단지역 정류장 하차', '간선 503, 504, 571, 652', '지선 5536, 5615, 5616, 5713'],
  },
  {
    title: '자가용',
    icon: CarIcon,
    copy: ['내비게이션에 태일씨앤티 또는 가산디지털2로 101 검색', '건물 내 주차 가능 (B동 지하 주차장)'],
  },
];
const philosophySlogans = [
  {
    title: '하나된 태일',
    copy: '모두가 하나의 목표를 향해 신뢰와 협력으로 함께합니다',
    keyword: 'ONE',
  },
  {
    title: '혁신적인 태일',
    copy: '창의와 혁신으로 변화를 주도하며 새로운 가치를 만들어갑니다',
    keyword: 'INNOVATIVE',
  },
  {
    title: '백년대계 태일',
    copy: '고객과 사회의 가치를 생각하며 백년을 이어갈 미래를 설계합니다',
    keyword: 'FOREVER',
  },
];

function PhilosophyValueIcon({ index }) {
  if (index === 0) {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48">
        <path d="M24 7 43 18 24 42 5 18Z" />
        <path d="M5 18h38M15 18l9 24 9-24M16 7l8 11 8-11" />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48">
        <path d="M12 25a12 12 0 0 1 24 0" />
        <path d="M9 25h30v8H9z" />
        <path d="M20 13v12M28 13v12" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 48 48">
      <path d="M10 38h28" />
      <path d="M14 34V22h7v12M25 34V14h7v20" />
      <path d="M12 16h10l-4-4M36 12v10l-4-4" />
    </svg>
  );
}

function GreetingPanel() {
  return (
    <div className="company-panel company-greeting">
      <DetailTitle>CEO 인사말</DetailTitle>
      <div className="company-greeting-visual">
        <img className="media-cover" src={companyAssets.greetingImage} alt="태일씨앤티 대표 인사말" />
      </div>
      <div className="company-greeting-copy">
        {greetingParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

function PhilosophyPanel() {
  return (
    <div className="company-panel company-philosophy-panel">
      <DetailTitle>경영이념</DetailTitle>
      <section className="company-philosophy-vision" aria-label="태일씨앤티 비전">
        <span>VISION</span>
        <h3>
          시대변화에 적응하여 누구보다 앞선 기술로 <br className="pc-only" /> 전문건설산업의 선도적 역할을 해 나갈 것입니다
        </h3>
      </section>
      <section className="company-philosophy-intro" aria-label="경영이념 소개">
        <div className="company-philosophy-intro-copy">
          <h3>
            첨단 기술과 품질, 신뢰로 <br /> <strong>전문건설산업을 선도합니다</strong>
          </h3>
          <p>
            태일씨앤티는 시대 변화에 선제적으로 대응하며, <br className="pc-only" /> 앞선 기술력과 철저한 품질관리, 신뢰를 바탕으로 <br className="pc-only" /> 전문건설산업의 새로운 기준을 만들어갑니다. <br /> 고객과 사회로부터 가장 신뢰받는 기업으로 <br className="pc-only" /> 지속 가능한 미래를 건설하겠습니다.
          </p>
        </div>
        <figure className="company-philosophy-visual">
          <img src={companyAssets.philosophyVisionImage} alt="전문건설산업의 미래를 선도하는 태일씨앤티 경영이념" />
        </figure>
      </section>
      <section className="company-philosophy-values" aria-label="핵심가치">
        <span className="section-label">핵심가치</span>
        <div className="company-value-grid">
          {companyValues.map((value) => (
            <article className="company-value-card" key={value.number}>
              <span>{value.number}</span>
              <PhilosophyValueIcon index={Number(value.number) - 1} />
              <h3>{value.title}</h3>
              <p>{value.copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="company-slogan-block" aria-label="슬로건">
        <div>
          <span className="section-label">슬로건</span>
          <h3>
            하나의 마음으로,
            <br className="pc-only" />
            더 나은 내일을 짓습니다
          </h3>
          <p>
            태일씨앤티는 하나 된 마음과 혁신적인 도전정신으로<br className="pc-only" />
            현장의 가치를 만들어갑니다.
          </p>
        </div>
        <ul>
          {philosophySlogans.map((item) => (
            <li key={item.keyword}>
              <strong>{item.title}</strong>
              <span>{item.copy}</span>
              <em>{item.keyword}</em>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function HistoryPanel() {
  useEffect(() => {
    const handleScroll = () => {
      const container = document.querySelector('.history-container');
      const fillLine = document.querySelector('.timeline-fill-line');
      if (!container || !fillLine) return;

      const containerRect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      /* Find the first dot to use as the starting point */
      const firstDot = container.querySelector('.history-scroll-item .year-dot');
      let dotOffset = 35; /* fallback: top(24) + height(22)/2 */
      if (firstDot) {
        const dotRect = firstDot.getBoundingClientRect();
        dotOffset = dotRect.top + dotRect.height / 2 - containerRect.top;
      }

      /* Set fill-line to start at the first dot center */
      fillLine.style.top = `${dotOffset}px`;
      
      const triggerPoint = windowHeight * 0.6; 
      const containerTopFromTrigger = triggerPoint - containerRect.top;
      
      const availableHeight = containerRect.height - dotOffset;
      let progress = 0;
      if (containerTopFromTrigger > dotOffset) {
        progress = ((containerTopFromTrigger - dotOffset) / availableHeight) * 100;
      }
      
      progress = Math.min(Math.max(progress, 0), 100);
      fillLine.style.height = `${progress}%`;

      /* Use absolute position of fill bottom for dot activation */
      const fillBottom = containerRect.top + dotOffset + (availableHeight * progress) / 100;
      container.querySelectorAll('.history-scroll-item').forEach((item, idx) => {
        const dot = item.querySelector('.year-dot');
        if (!dot) return;

        const dotRect = dot.getBoundingClientRect();
        const isActive = idx === 0 || fillBottom >= dotRect.top;
        item.classList.toggle('is-dot-active', isActive);
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    
    const timer = setTimeout(handleScroll, 200);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="company-panel company-history-panel">
      <DetailTitle>회사연혁</DetailTitle>
      
      <div className="history-container history-center-line">
        <div className="timeline-fill-line" />
        
        {companyHistoryItems.map((item, idx) => {
          const isEven = idx % 2 === 0;
          const isInitialActive = idx === 0 ? 'is-dot-active' : '';
          return (
            <article
              className={`history-scroll-item scroll-fade ${isEven ? 'history-left' : 'history-right'} ${isInitialActive}`}
              id={`history-${item.year.replace(/\s+/g, '')}`}
              key={item.year}
            >
              <div className="year-dot" />

              <div className="history-col history-col-text">
                <span className="year-text">{item.year}</span>
                <div className="history-details-list">
                  {item.groups.map((group, gIdx) => (
                    <div className="history-group-wrapper" key={`${item.year}-${group.title}-${gIdx}`}>
                      <span className="history-group-tag">
                        {group.title}
                      </span>
                      <ul className="history-list">
                        {group.events.map((event, eIdx) => (
                          <li key={`${item.year}-${group.title}-${event.date}-${eIdx}`}>
                            <b>{event.date}</b>
                            <span>{event.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="history-col history-col-img">
                <figure className="detail-img-wrap">
                  <img className="detail-img" src={item.image} alt={`${item.year} ${item.caption}`} />
                </figure>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function PartnersPanel() {
  const [isMobile, setIsMobile] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 640px)');
    const updateMobileState = () => {
      setIsMobile(mobileQuery.matches);
    };

    updateMobileState();
    mobileQuery.addEventListener('change', updateMobileState);
    return () => mobileQuery.removeEventListener('change', updateMobileState);
  }, []);

  const visiblePartners = isMobile && !showAll ? partners.slice(0, 6) : partners;

  return (
    <div className="company-panel">
      <DetailTitle>주거래 시공사</DetailTitle>
      <div className="company-partner-lead" style={{ '--partner-bg': `url(${companyAssets.partnerBackgroundImage})` }}>
        <div>
          <h3>
            <span className="prevent-split">국내 주요 건설사와의 지속적인 협업으로</span>
            <br />
            <span className="prevent-split">신뢰를 쌓아가고 있습니다.</span>
          </h3>
          <p>
            국내 주요 시공사와의 협업을 통해
            <br />
            현장 대응력과 시공 신뢰를 강화해왔습니다.
          </p>
        </div>
      </div>
      <div className="company-logo-grid">
        {visiblePartners.map((partner) => (
          <a href={partner.url} key={partner.name} target="_blank" rel="noreferrer" aria-label={`${partner.name} 홈페이지`}>
            <img src={partner.logo} alt={partner.name} />
          </a>
        ))}
      </div>
      {isMobile && partners.length > 6 && (
        <ActionRow>
          <Button variant="green" icon={false} onClick={() => setShowAll(!showAll)}>
            {showAll ? '접기' : '더 보기'}
          </Button>
        </ActionRow>
      )}
    </div>
  );
}

function CertificationPanel() {
  const [isMobile, setIsMobile] = useState(false);
  const [showAllLicenses, setShowAllLicenses] = useState(false);
  const [showAllCerts, setShowAllCerts] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 640px)');
    const updateMobileState = () => {
      setIsMobile(mobileQuery.matches);
    };

    updateMobileState();
    mobileQuery.addEventListener('change', updateMobileState);
    return () => mobileQuery.removeEventListener('change', updateMobileState);
  }, []);

  const visibleLicenses = isMobile && !showAllLicenses ? licenseItems.slice(0, 3) : licenseItems;
  const visibleCerts = isMobile && !showAllCerts ? certificationItems.slice(0, 3) : certificationItems;

  return (
    <div className="company-panel">
      <DetailTitle>업·면허/인증</DetailTitle>
      <section className="company-card-section company-license-section">
        <h3 className="section-label">보유 면허 및 등록</h3>
        <div className="company-license-grid">
          {visibleLicenses.map((item) => {
            const documentHref = getDocumentHref(item);
            const previewImage = getDocumentPreview(item);
            const CardTag = documentHref ? 'a' : 'article';
            const linkProps = documentHref ? { href: documentHref, target: '_blank', rel: 'noreferrer' } : {};

            return (
              <CardTag className="company-license-card" key={`${item.title}-${item.date}`} {...linkProps}>
                {previewImage ? <img src={previewImage} alt="" aria-hidden="true" /> : null}
                <div className="company-license-copy">
                  <h4>{item.title}</h4>
                  <dl>
                    <div>
                      <dt>발급기관</dt>
                      <dd>{item.issuer}</dd>
                    </div>
                    <div>
                      <dt>취득일</dt>
                      <dd>{item.date}</dd>
                    </div>
                  </dl>
                  {item.note ? <p>{item.note}</p> : null}
                </div>
              </CardTag>
            );
          })}
        </div>
        {isMobile && licenseItems.length > 3 && (
          <ActionRow>
            <Button variant="green" icon={false} onClick={() => setShowAllLicenses(!showAllLicenses)}>
              {showAllLicenses ? '접기' : '더 보기'}
            </Button>
          </ActionRow>
        )}
      </section>
      <section className="company-card-section company-cert-section">
        <h3 className="section-label">인증 및 수상</h3>
        <div className="company-cert-grid">
          {visibleCerts.map((item) => {
            const documentHref = getDocumentHref(item);
            const previewImage = getDocumentPreview(item);
            const CardTag = documentHref ? 'a' : 'article';
            const linkProps = documentHref ? { href: documentHref, target: '_blank', rel: 'noreferrer' } : {};

            return (
              <CardTag className="company-cert-card" key={`${item.title}-${item.date}`} {...linkProps}>
                {previewImage ? <img src={previewImage} alt="" aria-hidden="true" /> : null}
                <strong>{item.title}</strong>
                <dl>
                  <div>
                    <dt>인증기관</dt>
                    <dd>{item.issuer}</dd>
                  </div>
                  <div>
                    <dt>인증일</dt>
                    <dd>{item.date}</dd>
                  </div>
                </dl>
              </CardTag>
            );
          })}
        </div>
        {isMobile && certificationItems.length > 3 && (
          <ActionRow>
            <Button variant="green" icon={false} onClick={() => setShowAllCerts(!showAllCerts)}>
              {showAllCerts ? '접기' : '더 보기'}
            </Button>
          </ActionRow>
        )}
      </section>
    </div>
  );
}

function LocationPanel() {
  const googleMapQuery = encodeURIComponent(locationInfo[0].value);

  return (
    <div className="company-panel">
      <DetailTitle>찾아오시는 길</DetailTitle>
      <div className="company-location-grid">
        <div className="company-map-card" aria-label="태일씨앤티 본사 위치 지도">
          <iframe
            title="태일씨앤티 본사 위치 지도"
            src={`https://www.google.com/maps?q=${googleMapQuery}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            className="company-map-link"
            href={`https://www.google.com/maps/search/?api=1&query=${googleMapQuery}`}
            target="_blank"
            rel="noreferrer"
          >
            지도 크게 보기
          </a>
        </div>
        <div className="company-info-card">
          <h3>태일씨앤티 본사</h3>
          {locationInfo.map((item) => {
            const Icon = locationContactIcons[item.label] || MapPinIcon;

            return (
              <dl key={item.label}>
                <dt>
                  <Icon />
                  {item.label}
                </dt>
                <dd>{item.value}</dd>
              </dl>
            );
          })}
        </div>
      </div>
      <h3 className="section-label company-transport-title">교통안내</h3>
      <div className="company-location-lower">
        <div className="company-transport-grid">
          {transportItems.map((item) => {
            const Icon = item.icon;

            return (
              <article key={item.title}>
                <Icon />
                <div>
                  <h4>{item.title}</h4>
                  {item.copy.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
        <figure className="company-location-photo">
          <img src={companyAssets.officeBuilding} alt="태일씨앤티 본사 전경" />
          <figcaption>
            <strong>태일씨앤티 본사 전경</strong>
            <span>한라원앤원타워 B동 17층</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

const panels = {
  '#company-greeting': <GreetingPanel />,
  '#company-philosophy': <PhilosophyPanel />,
  '#company-history': <HistoryPanel />,
  '#company-partners': <PartnersPanel />,
  '#company-certification': <CertificationPanel />,
  '#company-location': <LocationPanel />,
};

export default function CompanyPage({ activeHash = companyDefaultHash }) {
  const currentHash = tabHashes.has(activeHash) ? activeHash : companyDefaultHash;
  const currentTitle = companyTabs.find((tab) => tab.href === currentHash)?.label;

  return (
    <main className="company-page">
      <DetailHero
        breadcrumbs={[
          { label: '홈', href: '#top' },
          { label: '회사소개', href: '#company-greeting' },
          { label: currentTitle },
        ]}
        image={companyAssets.companyHeroBg}
        title="회사소개"
      />

      <DetailTabs activeHref={currentHash} label="회사소개 메뉴" tabs={companyTabs} />

      <section className="company-content" aria-labelledby="company-current-title">
        <h1 id="company-current-title">{currentTitle}</h1>
        {panels[currentHash]}
      </section>
    </main>
  );
}
