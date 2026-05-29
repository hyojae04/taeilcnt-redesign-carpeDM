export default function Pagination({ page, totalPages, onPage }) {
  if (totalPages <= 1) return null;

  const pageWindow = 5;
  const startPage = Math.min(
    Math.max(1, page - Math.floor(pageWindow / 2)),
    Math.max(1, totalPages - pageWindow + 1),
  );
  const visiblePages = Array.from(
    { length: Math.min(pageWindow, totalPages - startPage + 1) },
    (_, index) => startPage + index,
  );

  return (
    <nav className="pagination" aria-label="페이지 이동">
      <button
        className="pagination-arrow"
        aria-label="이전 페이지"
        disabled={page === 1}
        onClick={() => onPage(page - 1)}
        type="button"
      >
        ‹
      </button>

      {visiblePages.map((num) => (
        <button
          key={num}
          className={`pagination-number${num === page ? ' is-active' : ''}`}
          aria-current={num === page ? 'page' : undefined}
          onClick={() => onPage(num)}
          type="button"
        >
          {num}
        </button>
      ))}

      <button
        className="pagination-arrow"
        aria-label="다음 페이지"
        disabled={page === totalPages}
        onClick={() => onPage(page + 1)}
        type="button"
      >
        ›
      </button>
    </nav>
  );
}
