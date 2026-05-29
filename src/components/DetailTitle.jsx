export default function DetailTitle({ children, className = '' }) {
  const classes = ['detail-title', className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      <h2>{children}</h2>
    </div>
  );
}
