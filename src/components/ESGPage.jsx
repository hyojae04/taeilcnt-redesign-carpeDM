import { assets, featuredNews } from '../data/homeContent.js';
import { esgPolicyTabs, esgTabs } from '../data/navigation.js';
import ArticleDirectory from './ArticleDirectory.jsx';
import DetailHero from './DetailHero.jsx';
import DetailTabs from './DetailTabs.jsx';
import DetailTitle from './DetailTitle.jsx';
import ArticleDetailPage from './ArticleDetailPage.jsx';
import environmentManagementImage from '../assets/images/esg/environment-management.webp';
import ethicsManagementImage from '../assets/images/esg/ethics-management-redesign.webp';
import safetyManagementImage from '../assets/images/esg/safety-management.webp';
import esgHeroImage from '../assets/images/esg/esg-hero.webp';
import { Leaf, Users, Landmark, Globe, ShieldCheck, Scale } from 'lucide-react';

const societyArticles = featuredNews.filter((item) => item.source === 'society');
const educationArticles = featuredNews
  .filter((item) => item.source === 'news' && `${item.title || ''} ${item.summary || ''} ${item.contentHtml || ''}`.includes('교육'))
  .map((item) => ({
    ...item,
    category: '교육',
    id: `education-${item.id}`,
    source: 'society',
  }));
const socialDirectoryArticles = [...societyArticles, ...educationArticles]
  .sort((a, b) => Number((b.date || '').replace(/\D/g, '')) - Number((a.date || '').replace(/\D/g, '')));
const qualityPolicies = [
  '고객감동 최우선 경영 및 철저한 품질경영, 환경법규 준수 활동을 추진한다.',
  '재해 없는 완벽시공 및 철저한 사후관리, 환경성과의 지속적인 오염예방을 한다.',
  '끊임없는 기술개발 및 원가절감, 지속적인 친환경 제품의 실현을 한다.',
  '품질경영에 관한 법규 및 기타규정 준수를 위한 목표와 계획을 문서화하고 관리한다.',
  '품질경영을 위한 직원 교육체계를 수립하여 지속적인 교육훈련 기회를 제공한다.',
  '전 임직원은 자신의 업무 분야와 책임 영역에서 품질경영 활동을 지속적으로 수행한다.',
];

const socialActionCards = [
  {
    category: '기부',
    description: '지역사회와 미래세대를 위한 나눔 활동을 이어갑니다.',
    label: '기부',
  },
  {
    category: '봉사활동',
    description: '임직원이 함께 참여해 현장과 지역을 잇는 활동을 실천합니다.',
    label: '봉사',
  },
  {
    category: '교육',
    description: '안전과 ESG 인식 확산을 위한 교육 활동을 소개합니다.',
    label: '교육',
  },
];

const getCategoryArticles = (category) => socialDirectoryArticles.filter((article) => article.category === category);
const getCategoryHref = (category) => `#esg-social?category=${encodeURIComponent(category)}`;

function ESGManagementPanel() {
  return (
    <section className="detail-content esg-detail-content">
      <DetailTitle>ESG 경영</DetailTitle>
      <div className="esg-overview">
        <div className="esg-overview-copy">
          <h3>“기업의 ESG 실천”</h3>
          <ul>
            <li>지속가능한 가치, ESG로 실현합니다</li>
            <li>환경을 생각하고, 사회를 배려하며, 투명하게 경영합니다</li>
            <li>가치 있는 경영, 모두를 위한 약속</li>
            <li>지속가능한 미래, ESG로 연결합니다</li>
            <li>기업의 성장은 지구와 함께 가야 합니다</li>
          </ul>
        </div>
        <figure className="esg-overview-visual">
          <img className="media-cover" src={assets.esgImage} alt="" aria-hidden="true" />
        </figure>
      </div>

      {/* ESG Pillars Section */}
      <div className="esg-pillars">
        {/* Row 1: Environment */}
        <div className="esg-pillar-row">
          <div className="esg-pillar-badge esg-badge-env">
            <span className="esg-badge-num">01</span>
            <span className="esg-badge-icon">
              <Leaf aria-hidden="true" />
            </span>
          </div>
          <div className="esg-pillar-body">
            <div className="esg-pillar-content">
              <h4 className="esg-pillar-title">Environment (환경)</h4>
              <div className="esg-pillar-details">
                <ul className="esg-pillar-list">
                  <li>환경오염 방지</li>
                  <li>기후변화, 탄소배출</li>
                  <li>자원, 폐기물 관리</li>
                </ul>
                <ul className="esg-pillar-list">
                  <li>에너지 효율</li>
                  <li>생태계 보호</li>
                </ul>
              </div>
            </div>
            <div className="esg-pillar-divider"></div>
            <div className="esg-pillar-right-graphic">
              <Globe aria-hidden="true" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Row 2: Social */}
        <div className="esg-pillar-row">
          <div className="esg-pillar-badge esg-badge-social">
            <span className="esg-badge-num">02</span>
            <span className="esg-badge-icon">
              <Users aria-hidden="true" />
            </span>
          </div>
          <div className="esg-pillar-body">
            <div className="esg-pillar-content">
              <h4 className="esg-pillar-title">Social (사회적 책임)</h4>
              <div className="esg-pillar-details">
                <ul className="esg-pillar-list">
                  <li>인권, 성평등</li>
                  <li>산업안전보건</li>
                  <li>데이터 보안 및 고객만족</li>
                </ul>
                <ul className="esg-pillar-list">
                  <li>지역사회 기여</li>
                  <li>공급망 관리</li>
                </ul>
              </div>
            </div>
            <div className="esg-pillar-divider"></div>
            <div className="esg-pillar-right-graphic">
              <ShieldCheck aria-hidden="true" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Row 3: Governance */}
        <div className="esg-pillar-row">
          <div className="esg-pillar-badge esg-badge-gov">
            <span className="esg-badge-num">03</span>
            <span className="esg-badge-icon">
              <Landmark aria-hidden="true" />
            </span>
          </div>
          <div className="esg-pillar-body">
            <div className="esg-pillar-content">
              <h4 className="esg-pillar-title">Governance (지배구조)</h4>
              <div className="esg-pillar-details">
                <ul className="esg-pillar-list">
                  <li>주주 권익 보호</li>
                  <li>윤리경영, 반부패</li>
                  <li>법령준수</li>
                </ul>
                <ul className="esg-pillar-list">
                  <li>공정경쟁</li>
                  <li>이사회 및 감사</li>
                </ul>
              </div>
            </div>
            <div className="esg-pillar-divider"></div>
            <div className="esg-pillar-right-graphic">
              <Scale aria-hidden="true" strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}

function SocialContributionPanel({ initialCategory }) {
  return (
    <ArticleDirectory
      articles={socialDirectoryArticles}
      initialCategory={initialCategory}
      title="사회공헌"
      variant="social"
    />
  );
}

function QualityManagementPanel() {
  return (
    <section className="detail-content esg-detail-content">
      <DetailTitle>품질경영</DetailTitle>
      <div className="esg-quality-lead">
        <p>
          태일씨앤티는 고객의 기대와 요구를 만족시키는 최고 품질의 제품공급과 서비스,
          인간과 자연의 조화를 위한 지속 가능한 기술개발을 실천합니다.
        </p>
      </div>
      <div className="esg-quality-policy">
        <header>
          <h3>경영방침</h3>
          <p>
            방침 : 고객감동
            <br />
            목표 : 초일류기업실현
          </p>
        </header>
        <ol>
          {qualityPolicies.map((policy) => (
            <li key={policy}>{policy}</li>
          ))}
        </ol>
        <div className="esg-quality-note">
          <p>고객요건과 법규요건에 대한 철저한 파악과정을 통하여,</p>
          <p>지속적인 고객만족, 친환경적 시공, 부적합의 제로점을 추구합니다.</p>
        </div>
      </div>
      <p className="esg-quality-closing">
        당사는 품질/환경경영시스템을 수립하고 모든 조직과 임직원이
        경영시스템을 실행하며 유지, 개선되도록 노력합니다.
      </p>
    </section>
  );
}

function SafetyManagementPanel() {
  return (
    <section className="detail-content esg-detail-content">
      <DetailTitle>안전경영</DetailTitle>
      <figure className="esg-policy-figure esg-safety-figure">
        <img src={safetyManagementImage} alt="안전·보건 경영방침 및 목표" />
      </figure>
    </section>
  );
}

function EnvironmentManagementPanel() {
  return (
    <section className="detail-content esg-detail-content">
      <DetailTitle>환경경영</DetailTitle>
      <figure className="esg-policy-figure esg-environment-figure">
        <img src={environmentManagementImage} alt="환경경영 방침" />
      </figure>
    </section>
  );
}

function EthicsManagementPanel() {
  return (
    <section className="detail-content esg-detail-content">
      <DetailTitle>윤리경영</DetailTitle>
      <figure className="esg-policy-figure esg-ethics-figure">
        <img src={ethicsManagementImage} alt="윤리경영 방침" />
      </figure>
    </section>
  );
}

export default function ESGPage({ activeHash = '#esg' }) {
  const [activePath, queryString = ''] = activeHash.split('?');
  const requestedCategory = new URLSearchParams(queryString).get('category') || undefined;
  const isDetail = activePath.startsWith('#esg-social/') || activePath.includes('/society-');
  const detailId = isDetail ? activePath.split('/')[1] : null;
  const article = detailId ? socialDirectoryArticles.find((a) => a.id === detailId) : null;

  const allTabs = [...esgTabs, ...esgPolicyTabs];
  const activeTab = allTabs.find((tab) => activePath === tab.href || activePath.startsWith(`${tab.href}/`)) ?? esgTabs[0];
  const isPolicyPage = esgPolicyTabs.some((tab) => tab.href === activeTab.href);
  const topActiveHref = isPolicyPage ? '#esg-quality' : activeTab.href;

  const renderPanel = () => {
    if (article) {
      const idx = socialDirectoryArticles.findIndex((a) => a.id === detailId);
      const nextArticle = idx > 0 ? socialDirectoryArticles[idx - 1] : null;
      const prevArticle = idx < socialDirectoryArticles.length - 1 ? socialDirectoryArticles[idx + 1] : null;
      return (
        <ArticleDetailPage
          article={article}
          onBack={() => { window.location.hash = '#esg-social'; }}
          prevArticle={prevArticle}
          nextArticle={nextArticle}
        />
      );
    }

    if (activeTab.href === '#esg-social') return <SocialContributionPanel initialCategory={requestedCategory} />;
    if (activeTab.href === '#esg-quality') return <QualityManagementPanel />;
    if (activeTab.href === '#esg-safety') return <SafetyManagementPanel />;
    if (activeTab.href === '#esg-environment') return <EnvironmentManagementPanel />;
    if (activeTab.href === '#esg-ethics') return <EthicsManagementPanel />;
    return <ESGManagementPanel />;
  };

  return (
    <main className="esg-detail-page">
      <DetailHero
        breadcrumbs={[
          { label: '홈', href: '#top' },
          { label: 'ESG경영', href: '#esg' },
          { label: activeTab.label },
        ]}
        className="esg-detail-hero"
        image={esgHeroImage}
        title="ESG경영"
      />
      <DetailTabs activeHref={topActiveHref} label="ESG경영 메뉴" tabs={esgTabs} />
      {isPolicyPage ? (
        <DetailTabs activeHref={activeTab.href} label="경영방침 메뉴" tabs={esgPolicyTabs} className="esg-policy-subtabs" />
      ) : null}
      {renderPanel()}
    </main>
  );
}
