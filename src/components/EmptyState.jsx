export default function EmptyState({
  action = null,
  children,
  className = '',
  title,
  variant = 'default',
}) {
  const classes = [
    'empty-state',
    variant !== 'default' ? `empty-state--${variant}` : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {title ? <h3>{title}</h3> : null}
      {children ? <p>{children}</p> : null}
      {action}
    </div>
  );
}
