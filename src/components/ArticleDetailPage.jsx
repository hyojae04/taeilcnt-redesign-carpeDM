import { useEffect } from 'react';
import { stripArticleTitle } from './ArticleDirectory.jsx';
import ActionRow from './ActionRow.jsx';
import Button from './Button.jsx';

export const resolveContentHtml = (html, resolvedImages = []) => {
  if (!html) return '';
  let processed = html;
  resolvedImages.forEach((img) => {
    if (img.image && img.resolvedUrl) {
      processed = processed.replaceAll(img.image, img.resolvedUrl);
    }
    if (img.remoteUrl && img.resolvedUrl) {
      processed = processed.replaceAll(img.remoteUrl, img.resolvedUrl);
    }
  });
  return processed;
};

export default function ArticleDetailPage({ article, onBack, prevArticle, nextArticle }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [article.id]);

  const cleanTitle = stripArticleTitle(article.title);
  const processedHtml = resolveContentHtml(article.contentHtml, article.images || []);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => alert('링크가 클립보드에 복사되었습니다.'))
      .catch(() => alert('링크 복사에 실패했습니다.'));
  };

  return (
    <article className="article-detail-view scroll-fade is-visible">
      <div className="article-detail-header">
        <div className="article-detail-meta">
          <span className="article-detail-category">{article.category || 'NEWS'}</span>
        </div>
        <h2 className="article-detail-title">{cleanTitle}</h2>
        <time className="article-detail-date">{article.date || '날짜 확인중'}</time>
      </div>

      <div className="article-detail-divider" />

      <div className="article-detail-body">
        {article.image && (
          <div className="article-detail-main-image">
            <img src={article.image} alt={cleanTitle} />
          </div>
        )}
        {processedHtml ? (
          <div 
            className="article-detail-html"
            dangerouslySetInnerHTML={{ __html: processedHtml }} 
          />
        ) : (
          <div className="article-detail-text">
            {article.contentText ? (
              article.contentText.split('\n').map((line, idx) => (
                <p key={idx}>{line}</p>
              ))
            ) : (
              <p>{article.summary}</p>
            )}
          </div>
        )}
      </div>

      <div className="article-detail-divider" />

      <div className="article-detail-nav">
        {nextArticle ? (
          <a href={`#${article.source === 'society' ? 'esg-social' : 'news'}/${nextArticle.id}`} className="nav-item next-item">
            <span className="nav-label">다음글</span>
            <span className="nav-title">{stripArticleTitle(nextArticle.title)}</span>
          </a>
        ) : (
          <div className="nav-item disabled-item">
            <span className="nav-label">다음글</span>
            <span className="nav-title">마지막 글입니다.</span>
          </div>
        )}
        {prevArticle ? (
          <a href={`#${article.source === 'society' ? 'esg-social' : 'news'}/${prevArticle.id}`} className="nav-item prev-item">
            <span className="nav-label">이전글</span>
            <span className="nav-title">{stripArticleTitle(prevArticle.title)}</span>
          </a>
        ) : (
          <div className="nav-item disabled-item">
            <span className="nav-label">이전글</span>
            <span className="nav-title">첫 번째 글입니다.</span>
          </div>
        )}
      </div>

      <ActionRow className="article-detail-footer">
        <Button variant="dark" icon={false} onClick={onBack}>
          목록으로
        </Button>
      </ActionRow>
    </article>
  );
}
