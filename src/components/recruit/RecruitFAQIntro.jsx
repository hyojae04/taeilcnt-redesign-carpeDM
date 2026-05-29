import { useState } from 'react';
import DetailTitle from '../DetailTitle.jsx';
import { faqItems } from '../../data/recruitFAQData.js';

export default function RecruitFAQIntro() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="recruit-faq">
      <DetailTitle className="recruit-guide-heading">채용FAQ</DetailTitle>

      <div className="recruit-faq-list" role="list">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              className={`recruit-faq-item${isOpen ? ' is-open' : ''}`}
              key={index}
              role="listitem"
            >
              <button
                className="recruit-faq-question"
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggle(index)}
              >
                <span className="recruit-faq-qmark">Q</span>
                <span className="recruit-faq-qtext">{item.question}</span>
                <span className="recruit-faq-icon" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              <div
                className="recruit-faq-answer"
                aria-hidden={!isOpen}
              >
                <div className="recruit-faq-answer-inner">
                  <span className="recruit-faq-amark">A</span>
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
