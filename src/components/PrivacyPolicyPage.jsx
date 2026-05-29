import DetailTitle from './DetailTitle.jsx';

const privacyItems = [
  '제1조, 개인정보의 처리 목적',
  '제2조, 개인정보의 처리 및 보유 기간',
  '제3조, 개인정보의 제 3자 제공에 관한 사항',
  '제4조, 개인정보처리의 위탁에 관한 사항',
  '제5조, 정보주체와 법정대리인의 권리·의무 및 그 행사방법에 관한 사항',
  '제6조, 처리하는 개인정보의 항목',
  '제7조, 개인정보의 파기에 관한 사항',
  '제8조, 개인정보 보호책임자에 관한 사항',
  '제9조, 개인정보 처리방침의 변경에 관한 사항',
  '제10조, 개인정보의 안전성 확보조치에 관한 사항',
  '제11조, 개인정보 자동 수집 장치의 설치·운영 및 그 거부에 관한 사항',
];

export default function PrivacyPolicyPage() {
  return (
    <main className="policy-page">
      <section className="detail-content policy-content">
        <DetailTitle>개인정보 처리방침</DetailTitle>
        <article className="privacy-policy-panel">
          <p>
            주식회사 태일씨앤티는 개인정보 보호법 제30조에 따라 정보주체의 개인정보를 보호하고 이와 관련한
            고충을 신속하고 원활하게 처리할 수 있도록 다음과 같이 개인정보 처리지침을 수립·공개합니다.
          </p>
          <ul>
            {privacyItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
}
