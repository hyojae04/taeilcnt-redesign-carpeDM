import { useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import PartnerStrip from './components/PartnerStrip.jsx';
import ProjectSection from './components/ProjectSection.jsx';
import ProjectDetailPage from './components/ProjectDetailPage.jsx';
import NewsSection from './components/NewsSection.jsx';
import ESGBanner from './components/ESGBanner.jsx';
import CompanyPage from './components/CompanyPage.jsx';
import PromotionPage from './components/PromotionPage.jsx';
import ESGPage from './components/ESGPage.jsx';
import RecruitPage from './components/RecruitPage.jsx';
import FooterInfoPage from './components/FooterInfoPage.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const prevHashRef = useRef(hash);
  const isCompanyPage = hash.startsWith('#company');
  const isProjectPage = hash.startsWith('#projects') || hash === '#project-map';
  const isPromotionPage = hash.startsWith('#news') || hash.startsWith('#promotion-');
  const isESGPage = hash.startsWith('#esg');
  const isRecruitPage = hash.startsWith('#recruit');
  const isFooterInfoPage = hash === '#sitemap' || hash === '#privacy' || hash === '#email';
  const isDetailPage = isCompanyPage || isProjectPage || isPromotionPage || isESGPage || isRecruitPage || isFooterInfoPage;

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash);

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (isDetailPage) {
      const prevHash = prevHashRef.current;
      const subCategories = ['housing', 'office', 'education', 'plant', 'highrise', 'retail', 'etc'];
      const isProjectSubCategory = (h) => subCategories.some((cat) => h === `#projects-${cat}`);
      
      const wasSubCategory = isProjectSubCategory(prevHash);
      const isSubCategory = isProjectSubCategory(hash);
      
      const isCategoryTransition = 
        (wasSubCategory || prevHash === '#projects') && 
        (isSubCategory || hash === '#projects');

      if (!isCategoryTransition) {
        window.scrollTo({ top: 0, left: 0 });
      }
    }
    prevHashRef.current = hash;
  }, [isDetailPage, hash]);

  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll(
        [
          'main > section',
          'main > article',
          '.detail-content > *',
          '.project-focus-card',
          '.project-detail-card',
          '.news-card',
          '.esg-card',
          '.scroll-fade',
          '.site-footer',
        ].join(', '),
      ),
    );

    if (!targets.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );

    targets.forEach((target) => {
      target.classList.add('scroll-fade');
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, [hash]);

  return (
    <div className="site-shell" id="top">
      <Header variant={isDetailPage ? 'solid' : 'overlay'} />
      {isCompanyPage ? (
        <CompanyPage activeHash={hash} />
      ) : isProjectPage ? (
        <ProjectDetailPage activeHash={hash} />
      ) : isPromotionPage ? (
        <PromotionPage activeHash={hash} />
      ) : isESGPage ? (
        <ESGPage activeHash={hash} />
      ) : isRecruitPage ? (
        <RecruitPage activeHash={hash} />
      ) : isFooterInfoPage ? (
        <FooterInfoPage activeHash={hash} />
      ) : (
        <main>
          <Hero />
          <PartnerStrip />
          <ProjectSection />
          <NewsSection />
          <ESGBanner />
        </main>
      )}
      <Footer />
    </div>
  );
}
