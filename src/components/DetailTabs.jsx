export default function DetailTabs({ activeHref, label, tabs, className = '' }) {
  return (
    <nav className={`detail-tabs ${className}`} aria-label={label}>
      {tabs.map((tab) => (
        <a
          className={tab.href === activeHref ? 'is-active' : ''}
          href={tab.href}
          key={tab.href}
          aria-current={tab.href === activeHref ? 'page' : undefined}
        >
          {tab.label}
        </a>
      ))}
    </nav>
  );
}
