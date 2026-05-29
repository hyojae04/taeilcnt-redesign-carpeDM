import { useMemo } from 'react';
import { partners } from '../data/homeContent.js';
import SectionHeading from './SectionHeading.jsx';

export default function PartnerStrip() {
  const marqueePartners = useMemo(() => [...partners, ...partners], []);

  return (
    <section className="partner-strip" id="partners" aria-label="주거래 시공사">
      <div className="partner-intro">
        <SectionHeading className="section-heading--compact">주거래 시공사</SectionHeading>
        <p>국내 주요 시공사와의 신뢰 기반 협력을 통해 안정적이고 완성도 높은 현장을 만들어갑니다</p>
      </div>

      <div className="partner-marquee" aria-label="주거래 시공사 로고 목록">
        <div className="partner-marquee-track">
          {marqueePartners.map((partner, index) => (
            <a className="partner-logo" href={partner.url} target="_blank" rel="noreferrer" key={`${partner.name}-${index}`}>
              <img src={partner.logo} alt={partner.name} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
