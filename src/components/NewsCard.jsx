import { stripArticleTitle } from './ArticleDirectory.jsx';

export default function NewsCard({ article }) {
  const targetHash = article.source === 'society'
    ? `#esg-social/${article.id}`
    : `#news/${article.id}`;

  return (
    <a href={targetHash} className="news-card">
      <img className="media-cover" src={article.thumbnail || article.image} alt={stripArticleTitle(article.title)} />
      <div>
        <p>{article.category || '뉴스'}</p>
        <h3>{stripArticleTitle(article.title)}</h3>
        <time>{article.date || '날짜 확인중'}</time>
      </div>
    </a>
  );
}
