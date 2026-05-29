import DetailTitle from './DetailTitle.jsx';
import { MailIcon } from './icons.jsx';

export default function EmailPolicyPage() {
  return (
    <main className="policy-page">
      <section className="detail-content policy-content">
        <DetailTitle>이메일무단수집거부</DetailTitle>
        <article className="email-policy-panel">
          <MailIcon className="email-policy-icon" />
          <p>
            본 웹사이트에 게시된 이메일 주소가 전자우편 수집 프로그램이나 그 밖의 기술적 장치를 이용하여 무단으로
            수집되는 것을 거부하며, 이를 위반시 정보통신망법에 의해 형사 처벌 됨을 유념하시기 바랍니다.
          </p>
          <strong>게시일 : 2014년 12월1일</strong>
        </article>
      </section>
    </main>
  );
}
