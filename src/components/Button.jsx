import { ArrowRightIcon } from './icons.jsx';

export default function Button({
  children,
  className = '',
  compact = false,
  href,
  icon = true,
  type = 'button',
  variant = 'outline',
  ...props
}) {
  const classes = [
    'button',
    `button-${variant}`,
    compact ? 'button-compact' : '',
    className,
  ].filter(Boolean).join(' ');

  const content = (
    <>
      <span>{children}</span>
      {icon ? <ArrowRightIcon className="button-icon" /> : null}
    </>
  );

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} type={type} {...props}>
      {content}
    </button>
  );
}
