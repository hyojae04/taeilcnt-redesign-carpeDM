import { ChevronRightIcon } from './icons.jsx';

export default function CarouselControls({
  className = '',
  label,
  nextLabel,
  onNext,
  onPrevious,
  previousLabel,
}) {
  const classNames = ['carousel-rail-actions', className].filter(Boolean).join(' ');

  return (
    <div className={classNames} aria-label={label}>
      <button className="rail-arrow rail-arrow-prev" type="button" aria-label={previousLabel} onClick={onPrevious}>
        <ChevronRightIcon />
      </button>
      <button className="rail-arrow rail-arrow-next" type="button" aria-label={nextLabel} onClick={onNext}>
        <ChevronRightIcon />
      </button>
    </div>
  );
}
