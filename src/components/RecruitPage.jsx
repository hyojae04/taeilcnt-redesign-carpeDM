import { recruitTabs } from '../data/navigation.js';
import recruitHeroBg from '../assets/images/recruit/recruit-hero-bg.webp';
import RecruitSystemIntro from './recruit/RecruitSystemIntro.jsx';
import RecruitGuideIntro from './recruit/RecruitGuideIntro.jsx';
import RecruitBenefitsIntro from './recruit/RecruitBenefitsIntro.jsx';
import RecruitFAQIntro from './recruit/RecruitFAQIntro.jsx';
import DetailHero from './DetailHero.jsx';
import DetailTabs from './DetailTabs.jsx';
import { defaultHash } from '../data/recruitData.js';

const panels = {
  '#recruit-system': RecruitSystemIntro,
  '#recruit-benefits': RecruitBenefitsIntro,
  '#recruit-guide': RecruitGuideIntro,
  '#recruit-faq': RecruitFAQIntro,
};

export default function RecruitPage({ activeHash = defaultHash }) {
  const currentHash = recruitTabs.some((tab) => tab.href === activeHash) ? activeHash : defaultHash;
  const currentTitle = recruitTabs.find((tab) => tab.href === currentHash)?.label;
  const ActivePanel = panels[currentHash];

  return (
    <main className="recruit-page">
      <DetailHero
        breadcrumbs={[
          { label: '홈', href: '#top' },
          { label: '인재채용', href: defaultHash },
          { label: currentTitle },
        ]}
        className="recruit-hero"
        image={recruitHeroBg}
        title="인재채용"
      />

      <DetailTabs activeHref={currentHash} label="인재채용 메뉴" tabs={recruitTabs} />

      <section className="recruit-content" aria-labelledby="recruit-current-title">
        <h1 id="recruit-current-title">{currentTitle}</h1>
        <ActivePanel />
      </section>
    </main>
  );
}
