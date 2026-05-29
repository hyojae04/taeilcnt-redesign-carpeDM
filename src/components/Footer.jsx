import { assets } from '../data/homeContent.js';
import { footerGuideLinks } from '../data/navigation.js';
import footerCityImage from '../assets/images/footer/footer-city.png';

const familySites = [
  { label: '태일인트라넷', href: 'http://intranet.taeilcnt.co.kr/grp/index.jsp' },
  { label: '태일NAS', href: 'http://mail.taeilcnt.co.kr:5000/' },
  { label: '태일원격지원', href: 'http://210.126.2.139:8080/' },
];

export default function Footer() {
  const handleFamilySiteChange = (event) => {
    const { value } = event.target;

    if (value) {
      window.open(value, '_blank', 'noopener,noreferrer');
      event.target.value = '';
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src={assets.logoWhite} alt="태일씨앤티" />
          <select aria-label="패밀리 사이트" defaultValue="" onChange={handleFamilySiteChange}>
            <option value="">FAMILY SITE</option>
            {familySites.map((site) => (
              <option key={site.href} value={site.href}>
                {site.label}
              </option>
            ))}
          </select>
        </div>
        <div className="footer-content">
          <section className="footer-guide" aria-label="하단 안내 메뉴">
            <nav className="footer-nav" aria-label="하단 안내 메뉴">
              {footerGuideLinks.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </section>
          <address>
            서울시 금천구 가산디지털2로 101(가산동 549-1)
            <br />
            한라원앤원타워 B동 17층 1701호
            <br />
            대표번호 070-8897-0761 | FAX 02-2101-2141
          </address>
          <p>COPYRIGHT (c) BY TAEILCNT, ALL RIGHTS RESERVED</p>
        </div>
        <img className="footer-city" src={footerCityImage} alt="" aria-hidden="true" />
      </div>
    </footer>
  );
}
