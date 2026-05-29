import { useState } from 'react';
import DetailHero from './DetailHero.jsx';
import DetailTabs from './DetailTabs.jsx';
import { LockIcon, MailIcon } from './icons.jsx';
import { footerInfoTabs, navItems } from '../data/navigation.js';
import footerInfoBg from '../assets/images/footer/footer-info-bg.webp';

const footerInfoPages = new Set(footerInfoTabs.map((tab) => tab.href));

const privacyPolicyItems = [
  {
    title: '제1조. 개인정보의 처리 목적',
    content: (
      <>
        <p>
          ㈜태일씨앤티는 다음 목적을 위하여 개인정보를 처리합니다. 처리된 개인정보는 명시된 목적 이외의
          용도로 이용되지 않으며, 목적이 변경될 경우 개인정보 보호법 제18조에 따라 별도 동의 등 필요한
          조치를 이행합니다.
        </p>
        <ul>
          <li><strong>채용 및 인사 관리</strong> — 입사 지원서 검토, 면접 안내, 채용 결과 통보</li>
          <li><strong>고객 문의 처리</strong> — 견적 요청, 민원 접수 및 처리, A/S 안내</li>
          <li><strong>계약 이행 및 서비스 제공</strong> — 도급 계약 체결, 공사 진행 현황 안내</li>
          <li><strong>법령상 의무 이행</strong> — 세금계산서 발행, 건설 관련 법령에 따른 신고·보고</li>
        </ul>
      </>
    ),
  },
  {
    title: '제2조. 개인정보의 처리 및 보유 기간',
    content: (
      <>
        <p>
          회사는 법령에서 정한 보유 기간 또는 정보주체로부터 동의받은 기간 내에서만 개인정보를
          처리·보유하며, 해당 기간이 경과하거나 처리 목적이 달성된 경우 즉시 파기합니다.
        </p>
        <ul>
          <li><strong>채용 지원자 정보</strong> — 채용 전형 완료 후 일정 기간 보유 후 파기</li>
          <li><strong>임직원 개인정보</strong> — 재직 기간 및 퇴직 후 관련 법령에서 정한 기간</li>
          <li><strong>거래처 담당자 정보</strong> — 계약 종료 후 상법 등 관련 법령에서 정한 기간</li>
          <li><strong>홈페이지 문의 이력</strong> — 처리 완료 후 일정 기간 보유 후 파기</li>
        </ul>
        <p>법령 위반에 따른 수사·조사가 진행 중인 경우에는 해당 절차 종료 시까지 보유할 수 있습니다.</p>
      </>
    ),
  },
  {
    title: '제3조. 개인정보의 제3자 제공에 관한 사항',
    content: (
      <>
        <p>
          회사는 정보주체의 개인정보를 제1조에서 명시한 목적 범위 내에서만 처리하며, 다음에 해당하는
          경우에 한하여 제3자에게 제공합니다.
        </p>
        <ul>
          <li>정보주체가 사전에 동의한 경우</li>
          <li>법령의 특별한 규정이 있거나 법령상 의무 이행을 위해 불가피한 경우</li>
          <li>계약 이행을 위해 발주처·감리사 등 공사 관계자에게 필요한 최소한의 정보를 제공하는 경우</li>
        </ul>
        <p>
          위의 경우를 제외하고 회사는 정보주체의 사전 동의 없이 개인정보를 외부에 제공하지 않습니다.
        </p>
      </>
    ),
  },
  {
    title: '제4조. 개인정보처리의 위탁에 관한 사항',
    content: (
      <>
        <p>
          회사는 원활한 업무 처리를 위해 개인정보 처리 업무의 일부를 외부에 위탁할 수 있으며, 위탁 시
          다음 사항을 계약서에 명시하여 관리합니다.
        </p>
        <ul>
          <li>위탁 목적 외 개인정보 처리 금지</li>
          <li>기술적·관리적 보호조치 의무 부과</li>
          <li>재위탁 제한 및 수탁자 관리·감독</li>
          <li>위탁 계약 종료 시 개인정보 즉시 반환 또는 파기</li>
        </ul>
      </>
    ),
  },
  {
    title: '제5조. 정보주체의 권리·의무 및 행사 방법',
    content: (
      <>
        <p>정보주체는 회사에 대해 언제든지 다음과 같은 개인정보 보호 관련 권리를 행사할 수 있습니다.</p>
        <ul>
          <li>보유 중인 개인정보에 대한 <strong>열람 요구</strong></li>
          <li>오류가 있는 정보에 대한 <strong>정정 요구</strong></li>
          <li>처리 불필요 정보에 대한 <strong>삭제 요구</strong></li>
          <li>특정 상황에서의 <strong>처리 정지 요구</strong></li>
        </ul>
        <p>
          권리 행사는 서면, 전자우편 등을 통해 회사 개인정보 보호 담당 부서에 요청하시면 지체 없이
          조치합니다.
        </p>
      </>
    ),
  },
  {
    title: '제6조. 처리하는 개인정보의 항목',
    content: (
      <>
        <p>회사는 서비스 제공 목적에 한하여 다음과 같은 개인정보 항목을 처리합니다.</p>
        <ul>
          <li><strong>채용 지원자</strong> — 성명, 연락처, 이메일, 학력, 경력, 자격증 등 지원서 기재 사항</li>
          <li><strong>임직원</strong> — 성명, 생년월일, 주소, 연락처, 계좌정보, 4대보험 관련 정보</li>
          <li><strong>거래처 담당자</strong> — 성명, 소속, 직위, 업무용 연락처, 이메일</li>
          <li><strong>홈페이지 문의자</strong> — 성명, 연락처, 이메일, 문의 내용</li>
          <li><strong>자동 수집 항목</strong> — IP 주소, 쿠키, 방문 일시, 브라우저 유형</li>
        </ul>
      </>
    ),
  },
  {
    title: '제7조. 개인정보의 파기에 관한 사항',
    content: (
      <>
        <p>
          회사는 보유 기간의 경과, 처리 목적 달성 등으로 개인정보가 불필요하게 된 경우 지체 없이 해당
          개인정보를 파기합니다.
        </p>
        <ul>
          <li><strong>전자적 파일 형태</strong> — 복구·재생이 불가능한 기술적 방법으로 완전 삭제</li>
          <li><strong>종이 문서</strong> — 분쇄기를 이용한 분쇄 또는 소각</li>
        </ul>
      </>
    ),
  },
  {
    title: '제8조. 개인정보 보호책임자에 관한 사항',
    content: (
      <>
        <p>
          회사는 개인정보 처리에 관한 업무를 총괄하고, 정보주체의 불만 처리 및 피해 구제를 위하여
          개인정보 보호책임자를 지정하고 있습니다.
        </p>
        <ul>
          <li><strong>개인정보 보호위원회</strong> — privacy.go.kr / 182</li>
          <li><strong>한국인터넷진흥원 개인정보 침해신고센터</strong> — privacy.kisa.or.kr / 118</li>
          <li><strong>대검찰청 사이버수사과</strong> — spo.go.kr / 1301</li>
          <li><strong>경찰청 사이버수사국</strong> — ecrm.cyber.go.kr / 182</li>
        </ul>
      </>
    ),
  },
  {
    title: '제9조. 개인정보 처리방침의 변경에 관한 사항',
    content: (
      <>
        <p>
          본 개인정보처리방침은 시행일로부터 적용됩니다. 법령 변경이나 회사 정책에 따라 내용이 변경될
          경우 홈페이지 공지사항을 통해 사전 고지합니다.
        </p>
        <ul>
          <li>공고일자 : 2014년 11월 24일</li>
          <li>시행일자 : 2014년 12월 01일</li>
        </ul>
      </>
    ),
  },
  {
    title: '제10조. 개인정보의 안전성 확보 조치',
    content: (
      <>
        <p>회사는 개인정보 보호법 제29조에 따라 개인정보의 안전한 처리를 위해 다음과 같은 조치를 시행합니다.</p>
        <ul>
          <li><strong>관리적 조치</strong> — 내부관리계획 수립·시행, 취급 인원 최소화, 정기 보안 교육</li>
          <li><strong>기술적 조치</strong> — 접근 권한 관리, 접근 통제, 개인정보 암호화, 보안 프로그램 최신화</li>
          <li><strong>물리적 조치</strong> — 서버실 및 문서 보관 공간 출입 통제, 잠금 장치 운영</li>
        </ul>
      </>
    ),
  },
  {
    title: '제11조. 쿠키의 설치·운영 및 거부',
    content: (
      <>
        <p>
          회사는 이용자에게 맞춤형 서비스를 제공하고 웹사이트 운영을 개선하기 위해 쿠키를 사용할 수
          있습니다.
        </p>
        <ul>
          <li><strong>사용 목적</strong> — 방문 서비스 분석, 세션 유지, 보안 강화 등</li>
          <li><strong>거부 방법</strong> — 브라우저 설정의 개인정보 및 보안 항목에서 차단할 수 있습니다.</li>
        </ul>
        <p>쿠키를 차단하면 일부 서비스 이용이 제한될 수 있습니다.</p>
      </>
    ),
  },
];

const renderSiteMapLinks = (items) => (
  <div className="footer-sitemap-link-list">
    {items.map((item) => (
      <div
        className={item.children?.length ? 'footer-sitemap-link-group' : 'footer-sitemap-link-row'}
        key={`${item.label}-${item.href}`}
      >
        <a className="footer-sitemap-link" href={item.href}>{item.label}</a>
        {item.children?.length ? (
          <div className="footer-sitemap-depth-list">
            {item.children.map((child) => (
              <a href={child.href} key={`${child.label}-${child.href}`}>{child.label}</a>
            ))}
          </div>
        ) : null}
      </div>
    ))}
  </div>
);

function SiteMapView() {
  return (
    <section className="footer-info-panel footer-sitemap-panel" aria-labelledby="footer-sitemap-title">
      <div className="footer-info-heading">
        <h2 id="footer-sitemap-title">전체 메뉴</h2>
      </div>
      <div className="footer-sitemap-grid">
        {navItems.map((item, index) => (
          <article className="footer-sitemap-card" key={item.label}>
            <div className="footer-sitemap-card-head">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <a className="footer-sitemap-card-title" href={item.href}>{item.label}</a>
            </div>
            {item.children?.length ? renderSiteMapLinks(item.children) : null}
          </article>
        ))}
        <article className="footer-sitemap-card footer-sitemap-card-utility">
          <div className="footer-sitemap-card-head">
            <span>{String(navItems.length + 1).padStart(2, '0')}</span>
            <strong className="footer-sitemap-card-title">이용 안내</strong>
          </div>
          {renderSiteMapLinks(footerInfoTabs)}
        </article>
      </div>
    </section>
  );
}

function ChevronIcon() {
  return (
    <svg
      className="footer-privacy-chevron"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3 5.5 8 10.5 13 5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PrivacyItem({ item, index, isOpen, onToggle }) {
  const triggerId = `footer-privacy-trigger-${index}`;
  const bodyId = `footer-privacy-body-${index}`;

  return (
    <li className={`footer-privacy-item${isOpen ? ' is-open' : ''}`}>
      <button
        id={triggerId}
        className="footer-privacy-trigger"
        aria-expanded={isOpen}
        aria-controls={bodyId}
        onClick={onToggle}
        type="button"
      >
        <span className="footer-privacy-trigger-num" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="footer-privacy-trigger-title">{item.title}</span>
        <ChevronIcon />
      </button>
      <div
        id={bodyId}
        className="footer-privacy-body"
        role="region"
        aria-labelledby={triggerId}
      >
        <div className="footer-privacy-body-inner">
          {item.content}
        </div>
      </div>
    </li>
  );
}

function PrivacyView() {
  const [openIndex, setOpenIndex] = useState(null);
  const toggle = (index) => setOpenIndex((current) => (current === index ? null : index));

  return (
    <section className="footer-info-panel footer-privacy-panel" aria-labelledby="footer-privacy-title">
      <div className="footer-info-heading">
        <h2 id="footer-privacy-title">개인정보처리방침</h2>
      </div>
      <div className="footer-privacy-intro">
        <div className="footer-privacy-intro-icon" aria-hidden="true">
          <LockIcon />
        </div>
        <p>
          ㈜태일씨앤티는 개인정보 보호법 제30조에 따라 정보주체의 개인정보를 보호하고 이와 관련한 고충을
          신속하고 원활하게 처리할 수 있도록 다음과 같이 개인정보 처리방침을 수립·공개합니다.
        </p>
      </div>
      <ol className="footer-privacy-list" aria-label="개인정보처리방침 조항 목록">
        {privacyPolicyItems.map((item, index) => (
          <PrivacyItem
            key={item.title}
            item={item}
            index={index}
            isOpen={openIndex === index}
            onToggle={() => toggle(index)}
          />
        ))}
      </ol>
    </section>
  );
}

function EmailPolicyView() {
  return (
    <section className="footer-info-panel footer-email-panel" aria-labelledby="footer-email-title">
      <div className="footer-info-heading">
        <h2 id="footer-email-title">이메일 무단수집 거부</h2>
      </div>
      <div className="footer-email-body">
        <div className="footer-email-icon-wrap" aria-hidden="true">
          <MailIcon />
        </div>
        <p className="footer-email-copy">
          본 웹사이트에 게시된 이메일 주소가 전자우편 수집 프로그램이나 그 밖의 기술적 장치를 이용하여
          무단으로 수집되는 것을 거부하며, 이를 위반 시 정보통신망 이용촉진 및 정보보호 등에 관한 법률에
          의해 형사 처벌될 수 있음을 유념하시기 바랍니다.
        </p>
        <dl className="footer-email-meta">
          <dt>게시일</dt>
          <dd>2014년 12월 1일</dd>
        </dl>
      </div>
    </section>
  );
}

export default function FooterInfoPage({ activeHash = '#sitemap' }) {
  const activePage = footerInfoPages.has(activeHash) ? activeHash : '#sitemap';

  return (
    <main className="footer-info-page">
      <DetailHero
        breadcrumbs={[
          { label: '홈', href: '#top' },
          { label: '이용 안내', href: '#sitemap' },
          { label: footerInfoTabs.find((tab) => tab.href === activePage)?.label || '사이트맵' },
        ]}
        className="footer-info-hero"
        image={footerInfoBg}
        title="이용 안내"
      />
      <DetailTabs activeHref={activePage} label="이용 안내 메뉴" tabs={footerInfoTabs} />
      <section className="detail-content footer-info-content">
        <div key={activePage} className="footer-info-panel-wrap">
          {activePage === '#privacy'
            ? <PrivacyView />
            : activePage === '#email'
              ? <EmailPolicyView />
              : <SiteMapView />}
        </div>
      </section>
    </main>
  );
}
