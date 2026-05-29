import fieldConstructionImage from '../assets/images/recruit/jobs/field-construction.webp';
import fieldSafetyImage from '../assets/images/recruit/jobs/field-safety.webp';
import fieldAdminImage from '../assets/images/recruit/jobs/field-admin.webp';
import headquartersAdminImage from '../assets/images/recruit/jobs/headquarters-admin.webp';
import materialsImage from '../assets/images/recruit/jobs/materials.webp';
import financeAccountingImage from '../assets/images/recruit/jobs/finance-accounting.webp';
import hrGeneralImage from '../assets/images/recruit/jobs/hr-general.webp';
import itImage from '../assets/images/recruit/jobs/it.webp';

export const defaultHash = '#recruit-system';

export const jobItems = [
  '현장공사',
  '현장안전',
  '현장공무',
  '본사공무',
  '자재',
  '재무회계',
  '인사/총무',
  'IT',
];

export const jobSections = ['업무개괄', '필요역량', 'Vision'];

export const jobData = {
  '현장공사': {
    image: fieldConstructionImage,
    description: '공사계획 수립부터 공사작업관리와 자재 기술개발까지 현장 시공을 주도합니다.',
    업무개괄: [
      '공사계획 수립',
      '공사작업관리',
      '자재 기술개발',
      '공사 특이사항 관리',
    ],
    필요역량: [
      '발주자 요구사항 이해, 공종별 체계화 기술, 건축적산, 공사비 분석',
      '도면이해, 공정 단계별 실행대응, 가공오차 분석, 거푸집 및 철근콘크리트 타설 제반 지식',
      '자재 특성 이해, 공기 단축 공법 제안 능력, 공법별 자재별 원가분석 기술',
      '안전점검 및 하도급 공사 관리',
    ],
    Vision: ['공사 작업관리 → 공사 계획 수립 → 자재/기술 개발'],
  },
  '현장안전': {
    image: fieldSafetyImage,
    description: '안전기획과 현장 점검, 안전보건교육을 통해 산업재해 예방 체계를 운영합니다.',
    업무개괄: [
      '안전기획',
      '안전점검',
      '안전보건교육',
      '산업재해 예방',
    ],
    필요역량: [
      '안전관리계획서 작성, 공정표 분석, 안전보건교육 연간 일정계획 수립',
      '산업안전규정 및 공정 지식, 산업안전시설 및 장비 지식',
      '안전교육 실습 매체 및 교수법',
      '산업재해 법규 이해',
    ],
    Vision: ['안전점검, 교육 및 산재 대응 → 안전기획'],
  },
  '현장공무': {
    image: fieldAdminImage,
    description: '공정, 자금, 원가, 자재와 현장 인력 운영을 종합적으로 관리합니다.',
    업무개괄: [
      '공정관리',
      '자금 및 원가관리',
      '자재관리',
      '현장인력 관리',
    ],
    필요역량: [
      '현장착공관리, 예정 공정표 분석, 발주자 요구 내용의 전반적 이해',
      '회계처리 기본 이해, 공정별 원가관리',
      '자재 납품계약서 등 이해, 자재 규격별 공종별 수요 이해',
      '인사노무관리, 장비관리',
    ],
    Vision: ['제반 현장 운영 → 공정관리, 자금/원가관리 → 협상력 강화'],
  },
  '본사공무': {
    image: headquartersAdminImage,
    description: '견적산출, 공정관리, 공무 행정과 산업 및 고객관리를 본사 관점에서 수행합니다.',
    업무개괄: [
      '견적산출',
      '공정관리',
      '공무 행정',
      '자금 및 원가관리',
      '산업 및 고객관리',
    ],
    필요역량: [
      '설계 검토 및 수익성 분석, 입찰-계약진행',
      '현장착공관리, 예정 공정표 분석',
      '회계 처리 기본 이해, 공정별 원가관리',
      '시공사 동향 파악 및 정보 교류',
      '하자관리, 건설업 규정 및 공문 대응능력',
    ],
    Vision: ['공정관리 → 자금/원가관리 → 견적 산출 → 협상력 강화'],
  },
  '자재': {
    image: materialsImage,
    description: '자재 사업기획, 구매관리, 조달기획과 운영관리를 통해 현장 자재 흐름을 관리합니다.',
    업무개괄: [
      '자재 사업기획',
      '자재 구매관리',
      '자재조달기획',
      '자재운영관리',
    ],
    필요역량: [
      '자재 품질요구조건 지식, 공정관리 프로세스 이해, 협력업체 관리',
      '견적서 분석, 구매계약 프로세스 이해, 설계도면 분석',
      '원가 및 손익 분석, 사업타당성 도출',
      '자재 입출고 및 유지보수 관련 지식',
    ],
    Vision: ['자재운영, 자재구매관리 → 자재조달기획 → 자재사업기획'],
  },
  '재무회계': {
    image: financeAccountingImage,
    description: '자금관리, 세무회계, 원가관리와 계약지원으로 재무 운영의 정확성을 높입니다.',
    업무개괄: [
      '자금관리',
      '세무회계',
      '원가관리',
      '계약지원',
    ],
    필요역량: [
      '증빙서류 관리, 회계 규정 및 처리 절차 이해',
      '세무 신고 및 규정 이해, 전표 처리, 재무제표 작성 및 분석',
      '원가분석, 일위대가산정 이해, 손익 분석',
      '계약 및 보증 증권 이해, 재무 신용 관리 절차 및 기준 파악',
    ],
    Vision: ['자금관리 → 계약지원/세무회계 → 자금 및 원가관리'],
  },
  '인사/총무': {
    image: hrGeneralImage,
    description: '인력운영과 총무 지원을 통해 조직 운영과 임직원 근무 환경을 안정적으로 관리합니다.',
    subGroups: [
      {
        title: '인사',
        업무개괄: ['인력운영', '인사기획', '평가보상', '노무관리', '인사행정'],
        필요역량: [
          '구인채널활용 및 근로기준법 이해',
          '직무분류체계 이해 및 직무평가',
          '평가체계 설계, 성과지표 도출',
          '취업규칙 및 노동법 이해',
        ],
        Vision: ['HR행정 → 인력운영, 평가보상 → 인사기획'],
      },
      {
        title: '총무',
        업무개괄: ['서무관리', '복지관리', '근무환경관리', '자산관리', '행사기획관리'],
        필요역량: [
          '증명서 발급, 문서관리규정 이해',
          '복리후생 규정 및 운영계획',
          '비품 및 사무공간 지원',
          '차량, 부동산, 자산 관리',
        ],
        Vision: ['서무, 복지, 근무환경 관리 → 자산(시설 포함)관리'],
      },
    ],
  },
  'IT': {
    image: itImage,
    description: '통신망, IT 시스템, 전산화 기획을 통해 업무 인프라를 안정적으로 운영합니다.',
    업무개괄: [
      '통신관리',
      'IT 시스템 운영 관리',
      '전산화 기획',
    ],
    필요역량: [
      '유무선 통신망 서비스 운영',
      'IT 장애 처리, 최신 IT 기술 동향 파악, 시스템 관련 지식',
      'IT 인프라 정보 파악, IT 도입 및 운영 여건 개선',
    ],
    Vision: ['통신, 시스템, 장비, 네트워크 관리 → IT 기획'],
  },
};

export const systemCards = [
  {
    key: 'growth',
    title: '책임과 성장',
    desc: '주도적으로 일하며 전문성과 리더십을 키워갈 수 있도록 지원합니다.',
  },
  {
    key: 'communication',
    title: '정직과 소통',
    desc: '투명한 소통과 공정한 원칙으로 신뢰받는 조직문화를 만듭니다.',
  },
  {
    key: 'community',
    title: '공동체 의식',
    desc: '서로를 존중하고 협력하여 더 큰 가치를 만들어갑니다.',
  },
  {
    key: 'innovation',
    title: '더 나은 방식',
    desc: '관행을 개선하고 혁신하여 더 나은 현장을 만들어갑니다.',
  }
];

export const evaluationSteps = [
  { step: '01', title: '목표설정' },
  { step: '02', title: '중간점검' },
  { step: '03', title: '역량평가' },
  { step: '04', title: '종합평가' }
];

export const rewardItems = [
  { label: '기본급' },
  { label: '성과급' },
  { label: '복리후생' },
  { label: '인센티브' }
];

export const guideSteps = [
  { step: '01', title: '서류전형', desc: '지원서 및 서류 검토' },
  { step: '02', title: '1차면접', desc: '직무 및 역량 면접' },
  { step: '03', title: '인성검사', desc: '인성 및 적성 검사' },
  { step: '04', title: '2차면접', desc: '임원 면접' },
  { step: '05', title: '최종합격', desc: '채용 합격' }
];
