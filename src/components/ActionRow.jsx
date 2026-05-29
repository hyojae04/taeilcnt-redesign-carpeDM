export default function ActionRow({ children, className = '' }) {
  const classes = ['action-row', className].filter(Boolean).join(' ');

  return <div className={classes}>{children}</div>;
}
