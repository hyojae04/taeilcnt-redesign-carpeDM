export default function DetailHero({ breadcrumbs = [], className = '', copy, eyebrow, image, title }) {
  const classes = ['detail-hero', className].filter(Boolean).join(' ');

  return (
    <section className={classes} aria-label={title}>
      {image ? <img src={image} alt="" aria-hidden="true" /> : null}
      <div className="detail-hero-copy">
        {eyebrow ? <p>{eyebrow}</p> : null}
        <h1>{title}</h1>
        {copy ? <span>{copy}</span> : null}
      </div>
      {breadcrumbs.length ? (
        <nav className="detail-hero-breadcrumb" aria-label="현재 위치">
          {breadcrumbs.map((item, index) =>
            item.href ? (
              <a href={item.href} key={`${item.label}-${index}`}>
                {item.label}
              </a>
            ) : (
              <span key={`${item.label}-${index}`}>{item.label}</span>
            ),
          )}
        </nav>
      ) : null}
    </section>
  );
}
