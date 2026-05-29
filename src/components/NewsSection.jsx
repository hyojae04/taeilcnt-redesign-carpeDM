import { useEffect, useMemo, useState } from 'react';
import { featuredNews } from '../data/homeContent.js';
import ActionRow from './ActionRow.jsx';
import Button from './Button.jsx';
import CarouselControls from './CarouselControls.jsx';
import NewsCard from './NewsCard.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function NewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const newsPageSize = Math.min(isMobile ? 1 : 3, featuredNews.length);
  const visibleNews = useMemo(
    () => {
      if (!featuredNews.length) {
        return [];
      }
      if (isMobile) {
        return featuredNews;
      }

      return Array.from({ length: 3 }, (_, offset) => featuredNews[(activeIndex + offset) % featuredNews.length]);
    },
    [activeIndex, isMobile],
  );

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 900px)');
    const updateMobileState = () => setIsMobile(mobileQuery.matches);

    updateMobileState();
    mobileQuery.addEventListener('change', updateMobileState);

    return () => mobileQuery.removeEventListener('change', updateMobileState);
  }, []);

  const moveNews = (direction) => {
    if (!featuredNews.length) {
      return;
    }

    setActiveIndex((current) => (current + direction * newsPageSize + featuredNews.length) % featuredNews.length);
  };

  return (
    <section className="showcase-section news-section" id="news">
      <div className="showcase-inner">
        <div className="section-intro">
          <SectionHeading>NEWS</SectionHeading>
          <p>프로젝트 진행 현황과 기업 소식을 전해드립니다</p>
        </div>
        <div className="news-rail-container">
          <div className="card-rail" aria-label="뉴스 목록">
            {visibleNews.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
          {!isMobile && (
            <CarouselControls
              label="뉴스 카드 이동"
              previousLabel="이전 뉴스 보기"
              nextLabel="다음 뉴스 보기"
              onPrevious={() => moveNews(-1)}
              onNext={() => moveNews(1)}
            />
          )}
        </div>
        <ActionRow className="news-more-action action-row--tight">
          <Button href="#news" variant="green">
            NEWS 더 보기
          </Button>
        </ActionRow>
      </div>
    </section>
  );
}
