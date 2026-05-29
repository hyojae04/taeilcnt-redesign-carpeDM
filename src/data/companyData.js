import companyHeroBg from '../assets/images/company/company-hero-bg.webp';
import greetingImage from '../assets/images/company/greeting-redesign-02.webp';
import partnerBackgroundImage from '../assets/images/company/partner-bg-redesign.webp';
import philosophyVisionImage from '../assets/images/company/philosophy-vision-mockup.webp';
import officeBuilding from '../assets/images/company/office-building.webp';

const certificationAssetModules = import.meta.glob('../assets/images/company/certifications/*.{jpg,png,webp}', {
  eager: true,
  import: 'default',
});
const certificationAsset = (fileName) => certificationAssetModules[`../assets/images/company/certifications/${fileName}`];

export const companyDefaultHash = '#company-greeting';

export const companyAssets = {
  companyHeroBg,
  greetingImage,
  partnerBackgroundImage,
  philosophyVisionImage,
  officeBuilding,
};

const historyAssetModules = import.meta.glob('../assets/images/company/history/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});
const historyAsset = (fileName, fallback) => historyAssetModules[`../assets/images/company/history/${fileName}`] || fallback;

export const companyHistoryItems = [
  {
    year: '2025',
    summary: 'Westin Seoul Parnas 리모델링공사 / 용인 Cluster 1기 OBL / 다이소 세종 온라인센터',
    image: historyAsset('logo_01.png', partnerBackgroundImage),
    caption: '용인 Cluster 1기 OBL',
    groups: [
      {
        title: '수주',
        events: [
          { date: '25.02', text: 'Westin Seoul Parnas 리모델링공사' },
          { date: '25.02', text: '용인 Cluster 1기 OBL' },
          { date: '25.06', text: '다이소 세종 온라인센터' },
          { date: '25.07', text: '물류창고' },
        ],
      },
    ],
  },
  {
    year: '2023~2024',
    summary: '안성일죽 물류 센터 / 가산데이터센터 / 엔씨소프트 글로벌 RDI센터',
    image: historyAsset('logo_02.png', companyHeroBg),
    caption: '엔씨소프트 글로벌 RDI센터',
    groups: [
      {
        title: '수주',
        events: [
          { date: '23.03', text: '[한라] 안성일죽 물류 센터 신축공사' },
          { date: '23.11', text: '[디엘이앤씨] 가산데이터센터 신축공사' },
          { date: '24.01', text: '[KCC건설] 과천 지식정보타운 11-3블럭 신사옥 신축공사' },
          { date: '24.07', text: '[삼성물산] 엔씨소프트 글로벌 RDI센터' },
          { date: '24.10', text: '[SK에코플랜트] 용인 Cluster1기 공동구' },
        ],
      },
    ],
  },
  {
    year: '2022',
    summary: '몬트레아 한남 / P3 154KV 변전소 / 평택 P4 RC공사 1공구',
    image: historyAsset('logo_03.png', philosophyVisionImage),
    caption: 'P3 154KV 변전소',
    groups: [
      {
        title: '수주',
        events: [
          { date: '22.01', text: '[KCC건설] 몬트레아 한남 신축공사' },
          { date: '22.01', text: '[삼성엔지니어링] P3 154KV 변전소(Ph.3) 신축공사' },
          { date: '22.03', text: '[삼성물산] 평택 P4 RC공사 1공구' },
          { date: '22.05', text: '[한라] 미래인로지스부천 복합물류센터 신축공사' },
          { date: '22.08', text: '[디엘이앤씨] 판교 G2 업무시설 신축공사' },
        ],
      },
    ],
  },
  {
    year: '2021',
    summary: '부천 소사본동 주상복합 / CJ제일제당 논산공장 / 평택전자 P3 대기방지',
    image: historyAsset('logo_04.png', greetingImage),
    caption: '부천 소사본동 주상복합',
    groups: [
      {
        title: '수주',
        events: [
          { date: '21.04', text: '[한라] 부천 소사본동 주상복합 신축공사' },
          { date: '21.04', text: '[CJ] CJ제일제당 논산공장 COOKIT 공장 신축공사' },
          { date: '21.07', text: '[삼성엔지니어링] 평택전자 P3 대기방지 신축공사' },
        ],
      },
    ],
  },
  {
    year: '2020',
    summary: '판교 알파돔 / 브라이튼 여의도 복합시설 / 가산동 지식산업센터',
    image: historyAsset('logo_05.png', partnerBackgroundImage),
    caption: '브라이튼 여의도 복합시설',
    groups: [
      {
        title: '수주',
        events: [
          { date: '20.01', text: '[한라] 숭인동 오피스텔 신축공사' },
          { date: '20.02', text: '[삼성물산] 판교 알파돔 6-1블럭 중 2차' },
          { date: '20.03', text: '[삼성물산] P2-PJT FAB P2L 하층서편마감 RC공사 3-1공구' },
          { date: '20.04', text: '[GS건설] 브라이튼 여의도 복합시설 신축공사 1공구' },
          { date: '20.06', text: '[한라] 가산동 지식산업센터 신축공사' },
        ],
      },
    ],
  },
  {
    year: '2019',
    summary: '인사제도 개편 / 자체 서버 구축 및 홈페이지 개발 / 판교 알파돔 수주',
    image: historyAsset('logo_06.png', companyHeroBg),
    caption: '판교 알파돔 수주',
    groups: [
      {
        title: 'HR 재설계',
        events: [
          { date: '19.10', text: '인사제도 개편 (다면평가 외)' },
          { date: '19.12', text: '조직개편 (투자기획실 신설, 그 외 부서 통합/분리)' },
        ],
      },
      {
        title: 'IT Infra',
        events: [
          { date: '19.07', text: '자체 서버 구축 (인프라)' },
        ],
      },
      {
        title: '수주 / 투자',
        events: [
          { date: '19.01', text: '[삼성물산] 판교 알파돔 6-1 블럭 중 1차' },
          { date: '19.09', text: '태경 법인 및 3호 투자 조합 설립' },
        ],
      },
    ],
  },
  {
    year: '2018',
    summary: '모범납세자 표창 / 국토교통부장관 표창 / 평택 P2-PJT 수주',
    image: historyAsset('logo_07.png', philosophyVisionImage),
    caption: '평택 P2-PJT 현장',
    groups: [
      {
        title: '인증 / 표창',
        events: [
          { date: '18.01', text: '기술보증기금 벤처기업 인증' },
          { date: '18.03', text: '[국세청장] 모범납세자 표창' },
          { date: '18.11', text: '[국토교통부장관] 건설기능인의 날 표창' },
        ],
      },
      {
        title: '수주',
        events: [
          { date: '18.01', text: '[삼성물산] 평택 P2-PJT FAB' },
          { date: '18.02', text: '[삼성ENG] 평택전자 P2-PJT' },
        ],
      },
    ],
  },
  {
    year: '2017',
    summary: 'ISO/OHSAS 국제인증 / 좋은일자리 기업선정 / 평택 P-PJT 마감공사',
    image: historyAsset('logo_08.png', greetingImage),
    caption: '청라 디오스텔',
    groups: [
      {
        title: '협력/인증/수상',
        events: [
          { date: '17.07', text: '강서공업고등학교 산학협력' },
          { date: '17.08', text: 'KS Q ISO 9001 : 2015 인증' },
          { date: '17.08', text: 'KS I ISO 14001:2015 인증' },
        ],
      },
      {
        title: '수주',
        events: [
          { date: '17.03', text: '[슈프림건설] 청라 디오스텔' },
          { date: '17.04', text: '[삼성물산] 평택 P-PJT FAB 서편 마감공사' },
        ],
      },
    ],
  },
  {
    year: '2016',
    summary: '(주)태경이노베이션 법인전환 / 무역협회 무역업 등록 / MAIN-BIZ 인증',
    image: historyAsset('logo_09.png', partnerBackgroundImage),
    caption: '운정 신도시 센트럴푸르지오',
    groups: [
      {
        title: '법인전환 / 인증',
        events: [
          { date: '16.09', text: '태경 → (주) 태경이노베이션 법인전환' },
          { date: '16.10', text: '[(주)태경이노베이션] 한국무역협회 무역업 등록' },
        ],
      },
      {
        title: '수주',
        events: [
          { date: '16.03', text: '[대우건설] 운정 신도시 센트럴푸르지오' },
          { date: '16.04', text: '[삼성ENG] 평택 전자 P-PJT UT' },
          { date: '16.08', text: '[대우건설] 김포 풍무 2차 푸르지오 4공구' },
        ],
      },
    ],
  },
  {
    year: '2015',
    summary: '태경 설립 / 벤처기업 인증 / 평택 전자 P-PJT 변전소 수주',
    image: historyAsset('logo_10.png', companyHeroBg),
    caption: '광진경찰서 청사',
    groups: [
      {
        title: '설립/인증/수상',
        events: [
          { date: '15.01', text: '태경 설립' },
          { date: '15.11', text: '벤처기업 인증 획득' },
          { date: '15.12', text: '[한라] 안전부분 우수협력업체' },
        ],
      },
      {
        title: '수주',
        events: [
          { date: '15.04', text: '[삼성ENG] 평택 전자 P-PJT 154kv 변전소' },
          { date: '15.06', text: '[현대ENG] 힐스테이트 광교' },
        ],
      },
    ],
  },
  {
    year: '2014',
    summary: '기업부설연구소 승인 / 경기대학교 산학협력 / 대형 상업시설 수주',
    image: historyAsset('logo_11.png', philosophyVisionImage),
    caption: '판교 디테라스 신축공사',
    groups: [
      {
        title: '연구소 / 산학협력',
        events: [
          { date: '14.12', text: '기업부설연구소 인정 승인' },
          { date: '14.02', text: '경기대학교 산학협력' },
        ],
      },
      {
        title: '수주',
        events: [
          { date: '14.02', text: '[GS네오텍] 판교 디테라스' },
          { date: '14.04', text: '[삼성물산] 삼성창원병원 제3관' },
          { date: '14.07', text: '[신세계건설] 수원 광교 이마트' },
        ],
      },
    ],
  },
  {
    year: '2013 ~ 1994',
    summary: '(주)태일씨앤티 출범 / 김경수 대표이사 취임 / 지인개발 설립',
    image: historyAsset('logo_12.png', greetingImage),
    caption: '태일씨앤티 출범',
    groups: [
      {
        title: '설립 / 사명변경',
        events: [
          { date: '94.04', text: '지인개발 설립' },
          { date: '13.08', text: '(주) 태일씨앤티 사명변경 & 김경수 대표이사 취임' },
        ],
      },
      {
        title: '인증 / 수상',
        events: [
          { date: '99.12', text: 'ISO 9001 인증 획득' },
          { date: '10.03', text: '경영혁신형 중소기업 MAIN-BIZ 인증' },
          { date: '13.09', text: 'ISO 9001 : 2009 / 2008 인증 승인' },
          { date: '99.02', text: '대한주택공사 형틀부분 최우수상' },
          { date: '05.03', text: '대한주택공사 우수전문건설업' },
          { date: '10.03', text: '대한주택공사 철근콘크리트부문 수상' },
          { date: '10.03', text: '국토교통부장관 건설산업발전 기여 표창' },
        ],
      },
      {
        title: '수주',
        events: [
          { date: '13.11', text: '[삼성중공업] 거제도 8콤프 K암벽' },
          { date: '13.12', text: '[BYC] 전주 효자동 BYC빌딩' },
        ],
      },
    ],
  },
];

export const greetingParagraphs = [
  '태일씨앤티 홈페이지를 방문해 주신 고객 여러분 감사드립니다. 1994년 창립된 당사는 2013년 지인개발㈜에서 ㈜태일씨앤티로 사명을 변경하여, 철근 ·콘크리트 전문건설업계의 차별화된 서비스를 제공하기 위해 새로운 도전을 이어오고 있습니다.',
  '책임완수, 근면성실, 인화단결의 사훈을 바탕으로 기본과 원칙에 충실한 투명한 경영 구조를 이루는 것과 동시에 철저한 품질안전 관리로 고객감동을 실현하고, 상호존중 및 소통을 바탕으로 협력사와 상생하고자 합니다.',
  '태일씨앤티는 안전/품질 역량 강화, 자재기술 및 관리 혁신 등을 통하여 최상의 파트너십을 형성하여 국내외 건설산업발전에 기여하는 전문기업의 입지를 공고히 할 것입니다. 나아가 역동적인 사업가 정신을 바탕으로 철근가공, 건축소방, 투자, 무역에 이르기까지 다양한 사업을 발굴하여 장기 지속적 성장을 강화해 나가겠습니다.',
  '임직원 교육 프로그램, 투명한 성과관리 등 전략적 인적자원관리를 통해 책임과 성장, 정직과 소통, 더 나은 방식, 공동체 의식이라는 하나로 단결된 태일인 DNA를 발휘할 수 있도록 노력하고 있습니다.',
  '고인 물을 바라보지 않고, 기꺼이 그 위를 넘어 성장할 것이며, 올바른 가치 창출을 위해 혁신을 거듭하는 태일씨앤티를 따뜻한 애정과 관심으로 지켜봐 주시기 바랍니다.',
];

export const companyValues = [
  {
    number: '01',
    title: '고객감동 및 철저한 품질관리',
    copy: '현장과 고객의 기대를 정확히 읽고, 완성도 높은 품질로 신뢰를 쌓습니다.',
  },
  {
    number: '02',
    title: '무재해 완벽시공',
    copy: '안전을 최우선 기준으로 삼아 흔들림 없는 시공 체계를 유지합니다.',
  },
  {
    number: '03',
    title: '기술개발 및 원가절감',
    copy: '지속적인 기술 개선과 효율적인 관리로 더 큰 프로젝트 가치를 만듭니다.',
  },
];

export const licenseItems = [
  {
    title: '사업자 등록증',
    issuer: '금천구',
    date: '2023.12.19',
    note: '각자대표',
    thumbnail: certificationAsset('logo_000.png'),
    documentImage: certificationAsset('lisense_000.jpg'),
  },
  {
    title: '건설업 등록증 - 철근·콘크리트 공사업',
    issuer: '금천구',
    date: '2022.11.21',
    note: '재교부',
    thumbnail: certificationAsset('logo_001.png'),
    documentImage: certificationAsset('lisense_001.jpg'),
  },
  {
    title: '건설업 등록증 - 도장·습식·방수공사업',
    issuer: '금천구',
    date: '2022.11.21',
    note: '재교부',
    thumbnail: certificationAsset('logo_001.png'),
    documentImage: certificationAsset('lisense_002.jpg'),
  },
  {
    title: '건설업 등록증 - 구조물해체·비계공사업',
    issuer: '금천구',
    date: '2022.11.21',
    note: '재교부',
    thumbnail: certificationAsset('logo_001.png'),
    documentImage: certificationAsset('lisense_003.jpg'),
  },
  {
    title: '사업자 등록증',
    issuer: '관악구',
    date: '2015.10.28',
    thumbnail: certificationAsset('logo_00.png'),
    documentImage: certificationAsset('lisense_00.jpg'),
  },
  {
    title: '건설업 등록증 - 철근·콘크리트 공사업',
    issuer: '관악구',
    date: '1992.08.31',
    thumbnail: certificationAsset('logo_01.png'),
    documentUrl: 'http://www.taeilcnt.co.kr/home/file/upload/02.2019.pdf',
  },
  {
    title: '건설업 등록증 - 미장·방수·조적 공사업',
    issuer: '관악구',
    date: '2014.03.11',
    thumbnail: certificationAsset('logo_01.png'),
    documentUrl: 'http://www.taeilcnt.co.kr/home/file/upload/03.2019.pdf',
  },
  {
    title: '건설업 등록증 - 비계·구조물 해체 공사',
    issuer: '관악구',
    date: '2015.08.26',
    thumbnail: certificationAsset('logo_01.png'),
    documentUrl: 'http://www.taeilcnt.co.kr/home/file/upload/04.2019.pdf',
  },
];

export const certificationItems = [
  { title: '가족친화기업인증서', issuer: '금천구', date: '2022.12.14', thumbnail: certificationAsset('logo_003.png'), documentImage: certificationAsset('lisense_008.jpg') },
  { title: '좋은일자리기업 인증서', issuer: '금천구', date: '2017.09.15', thumbnail: certificationAsset('logo_004.png'), documentImage: certificationAsset('lisense_009.jpg') },
  { title: '인재육성형 중소기업 지정서', issuer: '금천구', date: '2022.10.01', thumbnail: certificationAsset('logo_005.png'), documentImage: certificationAsset('lisense_010.jpg') },
  { title: '근무혁신 우수기업 선정서', issuer: '금천구', date: '2022.11.16', thumbnail: certificationAsset('logo_006.png'), documentImage: certificationAsset('lisense_011.jpg') },
  { title: '품질경영시스템 인증서', issuer: 'KS Q ISO 9001:2015 / ISO 9001:2015', date: '2022.05.09', thumbnail: certificationAsset('logo_002.png'), documentImage: certificationAsset('lisense_004.jpg') },
  { title: '환경경영시스템 인증서', issuer: 'KS Q ISO 14001:2015 / ISO 14001:2015', date: '2022.05.09', thumbnail: certificationAsset('logo_002.png'), documentImage: certificationAsset('lisense_005.jpg') },
  { title: '안전보건경영시스템 인증서', issuer: 'KS Q ISO 45001:2018 / ISO 45001:2018', date: '2023.07.17', thumbnail: certificationAsset('logo_002.png'), documentImage: certificationAsset('lisense_006.jpg') },
  { title: '경영혁신형 중소기업 확인서', issuer: '금천구', date: '2022.10.26', thumbnail: certificationAsset('logo_03.png'), documentImage: certificationAsset('lisense_007.jpg') },
  { title: '품질경영시스템 인증서', issuer: 'ISO 9001:2015', date: '2020.08.28', thumbnail: certificationAsset('logo_04.png'), documentUrl: 'http://www.taeilcnt.co.kr/home/file/upload/iso9001_2020.jpg' },
  { title: '환경경영시스템 인증서', issuer: 'ISO 14001:2015', date: '2020.08.28', thumbnail: certificationAsset('logo_04.png'), documentUrl: 'http://www.taeilcnt.co.kr/home/file/upload/iso14001_2020.jpg' },
  { title: '안전보건경영시스템 인증서', issuer: 'OHSAS 18001:2007', date: '2020.08.28', thumbnail: certificationAsset('logo_04.png'), documentUrl: 'http://www.taeilcnt.co.kr/home/file/upload/iso45001_2020.jpg' },
  { title: '경영혁신형 중소기업 확인서', issuer: '관악구', date: '2019.10.21', thumbnail: certificationAsset('logo_03.png'), documentUrl: 'http://www.taeilcnt.co.kr/home/file/upload/mainbiz_2020.pdf' },
  { title: '벤처기업확인서', issuer: '금천구', date: '2023.01.09', thumbnail: certificationAsset('logo_007.png'), documentImage: certificationAsset('lisense_012.jpg') },
  { title: '중소기업확인서', issuer: '금천구', date: '2023.04.13', thumbnail: certificationAsset('logo_008.png'), documentImage: certificationAsset('lisense_013.jpg') },
  { title: '성과공유기업확인서', issuer: '금천구', date: '2023.10.26', thumbnail: certificationAsset('logo_008.png'), documentImage: certificationAsset('lisense_014.jpg') },
  { title: '소프트웨어사업자확인서', issuer: '금천구', date: '2024.01.30', thumbnail: certificationAsset('logo_009.png'), documentImage: certificationAsset('lisense_015.jpg') },
];

export const locationInfo = [
  { label: '주소', value: '서울특별시 금천구 가산디지털2로 101, 한라원앤원타워 B동 17층 1701호' },
  { label: '대표전화', value: '070-8897-0761' },
  { label: '팩스', value: '02-2101-2141' },
  { label: '이메일', value: 'taeilcnt@taeilcnt.co.kr' },
];
