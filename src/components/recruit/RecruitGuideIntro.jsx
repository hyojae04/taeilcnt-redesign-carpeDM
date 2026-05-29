import { useState } from 'react';
import DetailTitle from '../DetailTitle.jsx';
import { guideSteps, jobData, jobItems, jobSections } from '../../data/recruitData.js';
import { FileText, MessageSquare, UserCheck, Users, Trophy, ArrowRight } from 'lucide-react';

const stepIconMap = {
  '01': FileText,
  '02': MessageSquare,
  '03': UserCheck,
  '04': Users,
  '05': Trophy
};

export default function RecruitGuideIntro() {
  const [activeJob, setActiveJob] = useState(jobItems[0]);
  const currentJob = jobData[activeJob];
  const hasSubGroups = Boolean(currentJob.subGroups);

  return (
    <div className="recruit-guide">
      <DetailTitle className="recruit-guide-heading">채용가이드</DetailTitle>

      {/* 1. Recruitment Process Section */}
      <section className="recruit-process-section" aria-label="채용절차">
        <h2 className="recruit-section-title">채용절차</h2>
        <div className="recruit-process-circles-flow">
          {guideSteps.map((stepItem, index) => {
            const StepIcon = stepIconMap[stepItem.step];
            const isLast = index === guideSteps.length - 1;

            return (
              <div key={stepItem.step} className="recruit-process-step-container">
                <div className={`recruit-process-step-node ${isLast ? 'is-final' : ''}`}>
                  <div className="recruit-step-circle">
                    {StepIcon && <StepIcon />}
                  </div>
                  <div className="recruit-step-info">
                    <span className="recruit-step-num">{stepItem.step}</span>
                    <h3>{stepItem.title}</h3>
                    <p>{stepItem.desc}</p>
                  </div>
                </div>
                {!isLast && (
                  <div className="recruit-process-step-arrow">
                    <ArrowRight />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Job Introduction Section */}
      <section className="recruit-job-section" aria-label="직무소개">
        <div className="recruit-job-section-header">
          <h2 className="recruit-section-title">직무소개</h2>
        </div>

        {/* Job Tabs */}
        <div className="recruit-job-tabs" role="tablist" aria-label="직무 선택">
          {jobItems.map((job) => (
            <button
              type="button"
              className={job === activeJob ? 'is-active' : ''}
              key={job}
              onClick={() => setActiveJob(job)}
              role="tab"
              aria-selected={job === activeJob}
            >
              {job}
            </button>
          ))}
        </div>
        <div className="recruit-job-select-wrap">
          <select
            value={activeJob}
            onChange={(e) => setActiveJob(e.target.value)}
            aria-label="직무 선택"
          >
            {jobItems.map((job) => (
              <option key={job} value={job}>
                {job}
              </option>
            ))}
          </select>
        </div>

        {/* Job Details Box */}
        <div className="recruit-job-detail-box">
          <div className="recruit-job-detail-media">
            <img className="media-cover" src={currentJob.image} alt={`${activeJob} 직무 이미지`} />
          </div>
          <div className="recruit-job-detail-content">
            <h3 className="recruit-job-detail-title">{activeJob}</h3>
            <p className="recruit-job-detail-desc">{currentJob.description}</p>
            {hasSubGroups ? (
              <div className="recruit-job-subgroups">
                {currentJob.subGroups.map((group) => (
                  <article className="recruit-job-subgroup" key={group.title}>
                    <h4>{group.title}</h4>
                    <div className="recruit-job-detail-columns">
                      {jobSections.map((section) => (
                        <article className="recruit-job-col" key={`${group.title}-${section}`}>
                          <span className="recruit-job-col-title">{section}</span>
                          <ul>
                            {group[section].map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </article>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="recruit-job-detail-columns">
                {jobSections.map((section) => (
                  <article className="recruit-job-col" key={section}>
                    <span className="recruit-job-col-title">{section}</span>
                    <ul>
                      {currentJob[section].map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
