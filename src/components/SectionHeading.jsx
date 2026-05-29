export default function SectionHeading({ children, className = '' }) {
  const classes = ['section-heading', className].filter(Boolean).join(' ');

  return <h2 className={classes}>{children}</h2>;
}
