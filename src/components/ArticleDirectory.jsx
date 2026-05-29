import { useMemo, useState, useEffect } from 'react';
import DetailTitle from './DetailTitle.jsx';
import EmptyState from './EmptyState.jsx';
import Pagination from './Pagination.jsx';

const PAGE_SIZE = 6;
const ALL_CATEGORY = '전체';

export const stripArticleTitle = (title = '') => title.replace(/^\[[^\]]+\]\s*/, '');

function ArticleLink({ article, children, className }) {
  const targetHash = article.source === 'society'
    ? `#esg-social/${article.id}`
    : `#news/${article.id}`;

  return (
    <a className={className} href={targetHash}>
      {children}
    </a>
  );
}

function SliderSection({ articles }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplayActive, setIsAutoplayActive] = useState(true);

  useEffect(() => {
    if (!isAutoplayActive || articles.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % articles.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoplayActive, articles.length]);

  if (!articles || articles.length === 0) return null;
  const activeArticle = articles[currentSlide];

  const handlePrev = (e) => {
    e.preventDefault();
    setCurrentSlide((prev) => (prev - 1 + articles.length) % articles.length);
  };

  const handleNext = (e) => {
    e.preventDefault();
    setCurrentSlide((prev) => (prev + 1) % articles.length);
  };

  const togglePlay = (e) => {
    e.preventDefault();
    setIsAutoplayActive(!isAutoplayActive);
  };

  return (
    <div className="article-slider-container">
      <ArticleLink article={activeArticle} className="article-slide-item">
        <div className="article-slide-image-wrap">
          <img className="media-cover" src={activeArticle.image} alt={stripArticleTitle(activeArticle.title)} />
        </div>
        <div className="article-slide-content">
          <span className="article-slide-category">{activeArticle.category || 'NEWS'}</span>
          <h3>{stripArticleTitle(activeArticle.title)}</h3>
          <time>{activeArticle.date || '날짜 확인중'}</time>
        </div>
      </ArticleLink>
      <div className="article-slider-controls">
        <span className="slide-counter">
          <strong>{currentSlide + 1}</strong>/{articles.length}
        </span>
        <button onClick={togglePlay} className="slide-control-btn play-pause-btn" aria-label={isAutoplayActive ? "일시정지" : "재생"}>
          {isAutoplayActive ? (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
        <button onClick={handlePrev} className="slide-control-btn prev-btn" aria-label="이전 슬라이드">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button onClick={handleNext} className="slide-control-btn next-btn" aria-label="다음 슬라이드">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function ArticleListRow({ article }) {
  return (
    <ArticleLink article={article} className="article-split-list-item">
      {(article.thumbnail || article.image) && (
        <div className="article-list-row-img-wrap">
          <img className="media-cover media-cover--zoom" src={article.thumbnail || article.image} alt="" aria-hidden="true" />
        </div>
      )}
      <div className="article-list-row-text">
        <h4>{stripArticleTitle(article.title)}</h4>
        <time>{article.date || '날짜 확인중'}</time>
      </div>
    </ArticleLink>
  );
}

function ArticleCard({ article }) {
  return (
    <ArticleLink article={article} className="article-grid-card">
      <div className="article-card-image-wrap">
        {(article.thumbnail || article.image) && (
          <img className="media-cover media-cover--zoom" src={article.thumbnail || article.image} alt="" aria-hidden="true" />
        )}
      </div>
      <div className="article-card-content">
        <h3>{stripArticleTitle(article.title)}</h3>
        <time>{article.date || '날짜 확인중'}</time>
      </div>
    </ArticleLink>
  );
}

export default function ArticleDirectory({ articles, title, variant = 'news', initialCategory = ALL_CATEGORY }) {
  const [activeCategory, setActiveCategory] = useState(initialCategory || ALL_CATEGORY);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const categories = useMemo(() => {
    const names = articles.map((article) => article.category).filter(Boolean);
    return [ALL_CATEGORY, ...Array.from(new Set(names))];
  }, [articles]);

  const normalizedQuery = query.trim().toLowerCase();
  const isFiltered = activeCategory !== ALL_CATEGORY || normalizedQuery.length > 0 || page > 1;

  const filteredArticles = useMemo(
    () => articles.filter((article) => {
      const matchesCategory = activeCategory === ALL_CATEGORY || article.category === activeCategory;
      const haystack = `${article.title || ''} ${article.summary || ''} ${article.category || ''}`.toLowerCase();
      const matchesQuery = !normalizedQuery || haystack.includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    }),
    [activeCategory, articles, normalizedQuery],
  );

  const sliderArticles = useMemo(() => {
    return articles.slice(0, 5);
  }, [articles]);

  const leadCategory = variant === 'news' ? '공지사항' : '사회공헌';
  const subLeadCategory = '기타';

  const leftArticles = useMemo(() => {
    return articles.filter(a => a.category === leadCategory).slice(0, 5);
  }, [articles, leadCategory]);

  const subLeadArticles = useMemo(() => {
    return articles.filter(a => a.category === subLeadCategory).slice(0, 5);
  }, [articles]);

  const rightCategories = useMemo(() => {
    return categories.filter(c => c !== ALL_CATEGORY && c !== leadCategory && c !== subLeadCategory);
  }, [categories, leadCategory]);

  const rightCategoryArticlesMap = useMemo(() => {
    return rightCategories.map(cat => ({
      category: cat,
      list: articles.filter(a => a.category === cat).slice(0, 3)
    }));
  }, [articles, rightCategories]);

  const visibleArticles = filteredArticles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));

  useEffect(() => {
    setPage(1);
  }, [activeCategory, query]);

  useEffect(() => {
    const nextCategory = categories.includes(initialCategory) ? initialCategory : ALL_CATEGORY;
    setActiveCategory(nextCategory);
  }, [categories, initialCategory]);

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
  };

  const handleQueryChange = (event) => {
    setQuery(event.target.value);
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    document.querySelector(`.article-directory-${variant}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className={`detail-content article-directory article-directory-${variant}`}>
      <DetailTitle>{title}</DetailTitle>

      {!isFiltered && (
        <SliderSection articles={sliderArticles} />
      )}

      {isFiltered && (
        <div className="article-search-panel">
          <div className="article-category-tabs" aria-label={`${title} 카테고리`}>
            {categories.map((category) => (
              <button
                className={category === activeCategory ? 'is-active' : ''}
                key={category}
                onClick={() => handleCategoryClick(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
          <div className="article-category-select-wrap">
            <select
              value={activeCategory}
              onChange={(e) => handleCategoryClick(e.target.value)}
              aria-label={`${title} 카테고리 선택`}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <label className="article-search-field">
            <span>검색어</span>
            <input
              onChange={handleQueryChange}
              placeholder="제목 또는 내용 검색"
              type="search"
              value={query}
            />
          </label>
        </div>
      )}

      {isFiltered ? (
        <div className="article-list" aria-label={`${title} 목록`}>
          {visibleArticles.length > 0 ? (
            <div className="article-card-grid">
              {visibleArticles.map((article) => (
                <ArticleCard article={article} key={article.id} />
              ))}
            </div>
          ) : (
            <EmptyState variant="list">검색된 콘텐츠가 없습니다.</EmptyState>
          )}
        </div>
      ) : (
        <div className="article-split-layout">
          <div className="article-split-left">
            <h3 className="split-section-title" onClick={() => handleCategoryClick(leadCategory)}>
              {leadCategory}
            </h3>
            <div className="article-split-list-wrap">
              {leftArticles.length > 0 ? (
                leftArticles.map(a => <ArticleListRow article={a} key={a.id} />)
              ) : (
                <EmptyState variant="subtle">등록된 기사가 없습니다.</EmptyState>
              )}
            </div>

            <h3 className="split-section-title split-section-title--spaced" onClick={() => handleCategoryClick(subLeadCategory)}>
              {subLeadCategory}
            </h3>
            <div className="article-split-list-wrap">
              {subLeadArticles.length > 0 ? (
                subLeadArticles.map(a => <ArticleListRow article={a} key={a.id} />)
              ) : (
                <EmptyState variant="subtle">등록된 기사가 없습니다.</EmptyState>
              )}
            </div>
          </div>

          <div className="article-split-right">
            {rightCategoryArticlesMap.map(({ category, list }) => (
              <div key={category} className="article-split-right-section" data-category={category}>
                <h3 className="split-section-title" onClick={() => handleCategoryClick(category)}>
                  {category}
                </h3>
                {list.length > 0 ? (
                  <div className="article-card-grid">
                    {list.map(a => <ArticleCard article={a} key={a.id} />)}
                  </div>
                ) : (
                  <EmptyState variant="subtle">등록된 기사가 없습니다.</EmptyState>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {isFiltered && (
        <Pagination page={page} totalPages={totalPages} onPage={handlePageChange} />
      )}
    </section>
  );
}
