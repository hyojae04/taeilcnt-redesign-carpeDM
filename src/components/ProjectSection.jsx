import { useEffect, useRef, useState } from 'react';
import { ArrowRightIcon } from './icons.jsx';
import housingImage from '../assets/images/order/focus-housing.webp';
import officeImage from '../assets/images/order/focus-office.webp';
import educationImage from '../assets/images/order/focus-education.webp';
import plantImage from '../assets/images/order/focus-plant.webp';
import retailImage from '../assets/images/order/focus-retail.webp';

const focusAreas = [
  {
    label: '주택',
    title: '주거가치의 기준을 세우는 시공 역량',
    href: '#projects-housing',
    image: housingImage,
  },
  {
    label: '업무시설',
    title: '업무시설의 가치를 높이는 현장 대응력',
    href: '#projects-office',
    image: officeImage,
  },
  {
    label: '교육/의료',
    title: '미래 인프라를 위한 정밀 시공',
    href: '#projects-education',
    image: educationImage,
  },
  {
    label: '플랜트',
    title: '산업시설의 안전과 완성도를 짓는 기술',
    href: '#projects-plant',
    image: plantImage,
  },
  {
    label: '판매시설',
    title: '상업공간의 완성도를 높이는 시공 품질',
    href: '#projects-retail',
    image: retailImage,
  },
];

export default function ProjectSection() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 640px)');
    const updateMobileState = () => setIsMobile(mobileQuery.matches);

    updateMobileState();
    mobileQuery.addEventListener('change', updateMobileState);
    return () => mobileQuery.removeEventListener('change', updateMobileState);
  }, []);

  useEffect(() => {
    if (!isMobile) {
      setActiveIndex(0);
      return;
    }

    const observerOptions = {
      root: null,
      rootMargin: '-42% 0px -42% 0px',
      threshold: 0.45,
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.getAttribute('data-index'), 10);
          setActiveIndex(index);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const currentCards = cardRefs.current.filter(Boolean);
    currentCards.forEach((card) => observer.observe(card));

    return () => {
      currentCards.forEach((card) => observer.unobserve(card));
      observer.disconnect();
    };
  }, [isMobile]);

  return (
    <section className="showcase-section project-section project-focus-section" id="projects" ref={sectionRef}>
      <div className="project-focus-grid" aria-label="주요 사업실적 분야">
        {focusAreas.map((area, index) => (
          <a
            className={`project-focus-card ${activeIndex === index ? 'project-focus-card-active' : ''}`}
            data-index={index}
            href={area.href}
            key={area.label}
            ref={(element) => {
              cardRefs.current[index] = element;
            }}
            aria-label={`${area.label} 사업실적 보기`}
          >
            <img src={area.image} alt="" aria-hidden="true" />
            <div className="project-focus-copy">
              <div className="project-focus-label-wrap">
                <span>{area.label}</span>
                <ArrowRightIcon className="button-icon" />
              </div>
              <h3>{area.title}</h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
