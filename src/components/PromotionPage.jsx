import { useState } from 'react';
import { featuredNews } from '../data/homeContent.js';
import ArticleDirectory from './ArticleDirectory.jsx';
import DetailHero from './DetailHero.jsx';
import DetailTabs from './DetailTabs.jsx';
import DetailTitle from './DetailTitle.jsx';
import ArticleDetailPage from './ArticleDetailPage.jsx';
import logoPrimaryImage from '../assets/brand/logo-primary-transparent.png';
import materialEbookImage from '../assets/images/promotion/materials/material-ebook.webp';
import materialRewardImageOne from '../assets/images/promotion/materials/material-reward-01.webp';
import materialRewardImageTwo from '../assets/images/promotion/materials/material-reward-02.webp';
import materialTomorrowImage from '../assets/images/promotion/materials/material-tomorrow.webp';
import promotionHeroBg from '../assets/images/promotion/promotion-hero-bg.webp';

const tabs = [
  { label: 'NEWS', href: '#news', key: 'news' },
  { label: '유튜브', href: '#promotion-youtube', key: 'youtube' },
  { label: '홍보자료', href: '#promotion-materials', key: 'materials' },
];

const newsArticles = featuredNews.filter((item) => item.source === 'news');

const DownloadIcon = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const promotionMaterials = [
  {
    title: '(주)태일씨앤티 eBook Sample Design',
    desc: '(주)태일씨앤티가 개발중인 전자 지명원 eBook Sample Design 입니다.',
    date: '2023.08.30',
    format: '자료',
    downloadUrl: 'http://www.taeilcnt.co.kr/home/filedown.jsp?dn=B&file=20230830125549801721&seq=192',
    images: [materialEbookImage],
  },
  {
    title: '내일채움공제',
    desc: '내일채움공제 안내 홍보자료입니다.',
    date: '2023.08.21',
    format: '자료',
    downloadUrl: 'http://www.taeilcnt.co.kr/home/filedown.jsp?dn=B&file=20230821130626241969&seq=191',
    images: [materialTomorrowImage],
  },
  {
    title: '장기근속 포상제도',
    desc: '장기근속 포상제도 안내 자료입니다.',
    date: '2023.05.17',
    format: '자료',
    downloadUrl: 'http://www.taeilcnt.co.kr/home/filedown.jsp?dn=B&file=20230517131046063549&seq=180',
    images: [materialRewardImageOne, materialRewardImageTwo],
  },
  {
    title: 'CI',
    desc: '태일씨앤티 CI 자료입니다.',
    date: '2019.09.05',
    format: '자료',
    downloadUrl: 'http://www.taeilcnt.co.kr/home/filedown.jsp?dn=B&file=20190905171703575680&seq=102',
    images: [logoPrimaryImage],
  },
];

function NewsPanel() {
  return (
    <ArticleDirectory
      articles={newsArticles}
      title="NEWS"
      variant="news"
    />
  );
}

const youtubeVideos = [
  {
    id: '5Z3fGjtwe4Y',
    title: '(주)태일씨앤티 공식 기업 PR 영상',
    desc: '태일씨앤티의 기업 경영 철학, 테이블 폼을 비롯한 스마트 건설 시공 현장 시스템, 그리고 미래 핵심 인재 육성 방향을 상세히 소개하는 공식 PR 영상입니다.',
    duration: '05:20',
    date: '2025.02.11',
  },
  {
    id: 'xEe5qWsr2mk',
    title: '태일씨앤티 공식 브랜드 홍보영상',
    desc: '전문건설산업을 선도하는 태일씨앤티의 우수한 시공 능력과 전국 주요 랜드마크 프로젝트 수행 성과를 감상하실 수 있는 홍보영상입니다.',
    duration: '03:45',
    date: '2024.08.15',
  },
  {
    id: 'eMN_RVwfVzo',
    title: '태일씨앤티 본사 사무실 이전 기념 대표이사 인터뷰',
    desc: '가산디지털단지 신사옥 이전과 함께 김경수 대표이사가 직접 밝히는 태일씨앤티의 성장 발자취와 제2의 도약을 향한 미래 비전입니다.',
    duration: '08:12',
    date: '2024.05.20',
  },

  {
    id: '5Z3fGjtwe4Y',
    title: '[스마트건설] 디지털 공정 전환을 통한 현장 공사비 절감 사례',
    desc: '스마트건설교류회 세미나에서 발표된 태일씨앤티의 혁신적인 디지털 시공 전환 사례와 실제 공기 단축 및 공사비 절감 성과 발표 자료입니다.',
    duration: '15:45',
    date: '2023.10.18',
  },
  {
    id: 'xEe5qWsr2mk',
    title: '태일씨앤티 건설 품질 안전 보건 경영 다큐멘터리',
    desc: '단 하나의 안전사고도 허용하지 않는 철저한 안전 보건 기준과 무결점 시공 품질 관리를 향한 태일씨앤티 임직원들의 현장 기록입니다.',
    duration: '06:15',
    date: '2023.07.12',
  }
];

function YoutubePanel() {
  const [activeVideo, setActiveVideo] = useState(youtubeVideos[0]);

  const handleVideoSelect = (video) => {
    setActiveVideo(video);
    document.querySelector('.youtube-featured-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="detail-content promotion-content youtube-content">
      <DetailTitle>유튜브</DetailTitle>

      <div className="youtube-featured-section">
        <div className="youtube-player-wrapper">
          <iframe
            src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=0&mute=1`}
            title={activeVideo.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
        <div className="youtube-featured-info">
          <span>TAEIL CNT CHANNEL</span>
          <h2>{activeVideo.title}</h2>
          <p>{activeVideo.desc}</p>
          <dl>
            <div>
              <dt>등록일</dt>
              <dd>{activeVideo.date}</dd>
            </div>
            <div>
              <dt>재생시간</dt>
              <dd>{activeVideo.duration}</dd>
            </div>
          </dl>
          <a
            className="youtube-channel-text-link"
            href="https://www.youtube.com/channel/UCop331ILpciVjyM-UAmNgtQ"
            target="_blank"
            rel="noopener noreferrer"
          >
            유튜브 채널 바로가기
          </a>
        </div>
      </div>

      <div className="youtube-list-section">
        <h3 className="section-label">전체 영상 ({youtubeVideos.length})</h3>
        <div className="youtube-list">
          {youtubeVideos.map((video) => {
            const isActive = video.id === activeVideo.id && video.title === activeVideo.title;
            return (
              <button
                type="button"
                className={`youtube-list-item ${isActive ? 'is-active' : ''}`}
                key={`${video.id}-${video.title}`}
                onClick={() => handleVideoSelect(video)}
              >
                <span>{String(youtubeVideos.indexOf(video) + 1).padStart(2, '0')}</span>
                <div>
                  <time>{video.date}</time>
                  <h4>{video.title}</h4>
                </div>
                <small>{video.duration}</small>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function MaterialsPanel() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="detail-content promotion-content">
      <DetailTitle>홍보자료</DetailTitle>
      
      <div className="recruit-faq promotion-material-faq">
        <div className="recruit-faq-list promotion-material-list" role="list">
          {promotionMaterials.map((mat, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                className={`recruit-faq-item${isOpen ? ' is-open' : ''}`}
                key={index}
                role="listitem"
              >
                <button
                  className="recruit-faq-question"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(index)}
                >
                  <span className="recruit-faq-qmark promotion-material-format">
                    {mat.format}
                  </span>
                  <span className="recruit-faq-qtext promotion-material-title">{mat.title}</span>
                  <span className="recruit-faq-icon" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <div
                  className="recruit-faq-answer"
                  aria-hidden={!isOpen}
                >
                  <div className="recruit-faq-answer-inner promotion-material-answer-inner">
                    <p className="promotion-material-desc">
                      {mat.desc}
                    </p>
                    {mat.images?.length ? (
                      <div className="promotion-material-images">
                        {mat.images.map((image) => (
                          <img src={image} alt={`${mat.title} 미리보기`} key={image} />
                        ))}
                      </div>
                    ) : null}
                    <div className="promotion-material-footer">
                      <span className="promotion-material-date">
                        등록일: {mat.date}
                      </span>
                      <a
                        href={mat.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="promotion-material-download"
                      >
                        <span>다운로드</span>
                        <DownloadIcon className="promotion-material-download-icon" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function PromotionPage({ activeHash = '#news' }) {
  const isDetail = activeHash.startsWith('#news/') || activeHash.includes('/news-');
  const detailId = isDetail ? activeHash.split('/')[1] : null;
  const article = detailId ? newsArticles.find((a) => a.id === detailId) : null;

  const activeKey = activeHash.startsWith('#promotion-youtube') ? 'youtube' : activeHash.startsWith('#promotion-materials') ? 'materials' : 'news';
  const activeTab = tabs.find((tab) => tab.key === activeKey) || tabs[0];

  const renderContent = () => {
    if (article) {
      const idx = newsArticles.findIndex((a) => a.id === detailId);
      const nextArticle = idx > 0 ? newsArticles[idx - 1] : null;
      const prevArticle = idx < newsArticles.length - 1 ? newsArticles[idx + 1] : null;
      return (
        <ArticleDetailPage
          article={article}
          onBack={() => { window.location.hash = '#news'; }}
          prevArticle={prevArticle}
          nextArticle={nextArticle}
        />
      );
    }
    if (activeKey === 'youtube') return <YoutubePanel />;
    if (activeKey === 'materials') return <MaterialsPanel />;
    return <NewsPanel />;
  };

  return (
    <main className="promotion-page">
      <DetailHero
        breadcrumbs={[
          { label: '홈', href: '#top' },
          { label: '홍보센터', href: '#news' },
          { label: activeTab.label },
        ]}
        className="promotion-hero"
        image={promotionHeroBg}
        title="홍보센터"
      />
      <DetailTabs activeHref={activeTab.href} label="홍보센터 메뉴" tabs={tabs} />
      {renderContent()}
    </main>
  );
}
