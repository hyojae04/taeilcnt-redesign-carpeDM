const projectStatusTab = { label: '공사수주 현황', href: '#projects' };
const projectCategoryTabs = [
  { label: '주택', href: '#projects-housing' },
  { label: '업무시설', href: '#projects-office' },
  { label: '교육/의료', href: '#projects-education' },
  { label: '플랜트', href: '#projects-plant' },
  { label: '초고층', href: '#projects-highrise' },
  { label: '판매시설', href: '#projects-retail' },
  { label: '기타', href: '#projects-etc' },
];
const projectMapTab = { label: 'Project Map', href: '#project-map' };
const projectCapabilityTab = { label: '건설시공능력', href: '#projects-capability' };
const esgManagementTab = { label: 'ESG 경영', href: '#esg' };
const esgSocialTab = { label: '사회공헌', href: '#esg-social' };
const esgQualityTab = { label: '품질경영', href: '#esg-quality' };
const esgSafetyTab = { label: '안전경영', href: '#esg-safety' };
const esgEnvironmentTab = { label: '환경경영', href: '#esg-environment' };
const esgEthicsTab = { label: '윤리경영', href: '#esg-ethics' };
const esgPolicyTab = {
  label: '경영방침',
  href: '#esg-quality',
  children: [esgQualityTab, esgSafetyTab, esgEnvironmentTab, esgEthicsTab],
};
const sitemapTab = { label: '사이트맵', href: '#sitemap' };
const privacyTab = { label: '개인정보처리방침', href: '#privacy' };
const emailPolicyTab = { label: '이메일무단수집거부', href: '#email' };

export const navItems = [
  {
    label: '회사소개',
    href: '#company',
    children: [
      { label: '인사말', href: '#company-greeting' },
      { label: '경영이념', href: '#company-philosophy' },
      { label: '회사연혁', href: '#company-history' },
      { label: '주거래 시공사', href: '#company-partners' },
      { label: '업·면허/인증', href: '#company-certification' },
      { label: '찾아오시는 길', href: '#company-location' },
    ],
  },
  {
    label: '사업실적',
    href: '#projects',
    children: [
      { ...projectStatusTab, children: projectCategoryTabs },
      projectMapTab,
      projectCapabilityTab,
    ],
  },
  {
    label: '홍보센터',
    href: '#news',
    children: [
      { label: 'News', href: '#news' },
      { label: '유튜브', href: '#promotion-youtube' },
      { label: '홍보자료', href: '#promotion-materials' },
    ],
  },
  {
    label: 'ESG경영',
    href: '#esg',
    children: [esgManagementTab, esgSocialTab, esgPolicyTab],
  },
  {
    label: '인재채용',
    href: '#recruit-system',
    children: [
      { label: '인사제도', href: '#recruit-system' },
      { label: '복리후생', href: '#recruit-benefits' },
      { label: '채용가이드', href: '#recruit-guide' },
      { label: '채용FAQ', href: '#recruit-faq' },
    ],
  },
];

export const recruitTabs = navItems[4].children;
export const companyTabs = navItems[0].children;
export const projectTabs = [projectStatusTab, projectMapTab, projectCapabilityTab];
export { projectCategoryTabs };
export const esgPolicyTabs = esgPolicyTab.children;
export const esgTabs = [esgManagementTab, esgSocialTab, esgPolicyTab];
export const footerInfoTabs = [sitemapTab, privacyTab, emailPolicyTab];
export const footerGuideLinks = [sitemapTab, navItems[0], privacyTab, emailPolicyTab];
