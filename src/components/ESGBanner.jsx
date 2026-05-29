import { assets } from '../data/homeContent.js';
import Button from './Button.jsx';
import SectionHeading from './SectionHeading.jsx';

export const esgCards = [
  {
    key: 'E',
    title: '환경',
    label: 'ENVIRONMENT',
    tone: 'green',
    icon: 'leaf',
    summary: '친환경 경영 실천을 통해 깨끗한 환경과 자원을 보호합니다.',
    points: ['친환경 자재 및 공법 적용', '에너지 절감 및 탄소 배출 저감', '환경 관리 및 오염 예방 활동 강화'],
  },
  {
    key: 'S',
    title: '사회',
    label: 'SOCIAL',
    tone: 'blue',
    icon: 'users',
    summary: '사람을 존중하고 지역사회와 상생하며 안전한 일터를 만듭니다.',
    points: ['임직원 안전 및 건강 최우선', '인재 육성 및 다양성 존중', '지역사회 상생 및 사회공헌 확대'],
  },
  {
    key: 'G',
    title: '지배구조',
    label: 'GOVERNANCE',
    tone: 'gold',
    icon: 'governance',
    summary: '투명하고 책임 있는 경영으로 신뢰받는 기업이 되겠습니다.',
    points: ['투명한 의사결정과 윤리경영 실천', '리스크 관리 및 컴플라이언스 강화', '주주 및 이해관계자와의 소통 확대'],
  },
];

export function ESGIcon({ name }) {
  if (name === 'leaf') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M11 20A7 7 0 0 1 4 13C4 7 9 4 20 4c0 11-3 16-9 16Z" />
        <path d="M4 20c4-5 8-8 16-16" />
      </svg>
    );
  }

  if (name === 'users') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 21h18" />
      <path d="M5 21V10" />
      <path d="M19 21V10" />
      <path d="M9 21V10" />
      <path d="M15 21V10" />
      <path d="M12 3 2 8h20Z" />
    </svg>
  );
}

export default function ESGBanner() {
  return (
    <section className="esg-banner" id="esg">
      <div className="esg-visual">
        <img src={assets.esgImage} alt="ESG 경영" />
        <div className="esg-copy">
          <p>지속가능한 미래, 함께하는 가치</p>
          <SectionHeading>
            ESG 경영으로
            <br className="pc-only" />더 나은 내일을 만듭니다
          </SectionHeading>
          <p className="body-copy">
            태일씨앤티는 환경을 생각하고, 사람을 존중하며,<br className="pc-only" />
            투명한 경영으로 지속가능한 미래를 만들어갑니다.
          </p>
          <Button href="#esg">ESG 경영 자세히 보기</Button>
        </div>
      </div>
    </section>
  );
}
