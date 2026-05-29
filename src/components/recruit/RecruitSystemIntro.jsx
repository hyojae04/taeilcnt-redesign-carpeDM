import DetailTitle from '../DetailTitle.jsx';
import { Users, MessageSquare, Lightbulb, ArrowRight, Plus, Target, ClipboardList, Award, Coins, BarChart3, Heart, Sparkles, TrendingUp } from 'lucide-react';

export default function RecruitSystemIntro() {
  return (
    <div className="recruit-guide">
      <div className="recruit-system-intro-header">
        <DetailTitle className="recruit-guide-heading">인사제도</DetailTitle>
      </div>

      {/* 1. Taeil People System Diagram Section */}
      <section className="recruit-system-diagram-section" aria-label="태일 인재 육성 체계">
        <div className="recruit-system-diagram">
          {/* Left Cards */}
          <div className="recruit-diagram-column recruit-diagram-left">
            <div className="recruit-diagram-card">
              <div className="recruit-card-header">
                <h3>책임과 성장</h3>
                <div className="recruit-card-icon">
                  <TrendingUp />
                </div>
              </div>
              <p>주도적으로 일하며 전문성과 리더십을 키워갈 수 있도록 지원합니다.</p>
            </div>
            <div className="recruit-diagram-card">
              <div className="recruit-card-header">
                <h3>공동체 의식</h3>
                <div className="recruit-card-icon">
                  <Users />
                </div>
              </div>
              <p>서로를 존중하고 협력하여 더 큰 가치를 만들어갑니다.</p>
            </div>
          </div>

          {/* Center Circle */}
          <div className="recruit-diagram-center">
            <div className="recruit-center-circle-outer">
              <div className="recruit-center-circle">
                <span className="recruit-circle-brand">TAEIL</span>
                <span className="recruit-circle-title">PEOPLE SYSTEM</span>
                <span className="recruit-circle-desc">함께 성장하는<br />사람 중심 인사제도</span>
              </div>
            </div>
          </div>

          {/* Right Cards */}
          <div className="recruit-diagram-column recruit-diagram-right">
            <div className="recruit-diagram-card">
              <div className="recruit-card-header">
                <h3>정직과 소통</h3>
                <div className="recruit-card-icon">
                  <MessageSquare />
                </div>
              </div>
              <p>투명한 소통과 공정한 원칙으로 신뢰받는 조직문화를 만듭니다.</p>
            </div>
            <div className="recruit-diagram-card">
              <div className="recruit-card-header">
                <h3>더 나은 방식</h3>
                <div className="recruit-card-icon">
                  <Lightbulb />
                </div>
              </div>
              <p>관행을 개선하고 혁신하여 더 나은 현장을 만들어갑니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Evaluation & Reward Grid Section */}
      <section className="recruit-eval-reward-section" aria-label="평가 및 보상제도">
        <div className="recruit-eval-reward-grid">
          {/* Evaluation System Card */}
          <div className="recruit-flow-section-group">
            <h2 className="recruit-section-title">평가제도</h2>
            <article className="recruit-flow-card recruit-eval-card">
            
            <div className="recruit-flow-main-content">
              <div className="recruit-eval-body">
                {/* 성과관리 시스템 Title */}
                <h4 className="recruit-eval-system-title">성과관리 시스템</h4>

                {/* 평가결과 활용 Title & Icon */}
                <div className="recruit-eval-use-header">
                  <h4>평가결과 활용</h4>
                  <svg viewBox="0 0 60 60" width="30" height="30">
                    <rect x="15" y="16" width="30" height="36" rx="4" fill="none" stroke="#2f7a5f" strokeWidth="4" />
                    <path d="M25 16 V11 H35 V16" fill="none" stroke="#2f7a5f" strokeWidth="4" strokeLinecap="round" />
                    <line x1="22" y1="26" x2="38" y2="26" stroke="#2f7a5f" strokeWidth="4" strokeLinecap="round" />
                    <line x1="22" y1="34" x2="38" y2="34" stroke="#2f7a5f" strokeWidth="4" strokeLinecap="round" />
                    <line x1="22" y1="42" x2="38" y2="42" stroke="#2f7a5f" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>

                {/* 성과관리 시스템 Content */}
                <div className="recruit-eval-system-content">
                  <div className="recruit-eval-type">
                    <span className="recruit-eval-type-label">업적평가</span>
                    <div className="recruit-eval-type-icon">
                      <svg viewBox="0 0 100 80" width="60" height="48">
                        <path d="M15 65 H85" stroke="#a0a0a0" strokeWidth="4" strokeLinecap="round" />
                        <path d="M20 60 L42 38 L62 46 L80 18" fill="none" stroke="#555555" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                  <div className="recruit-eval-plus-sign">+</div>
                  <div className="recruit-eval-type">
                    <span className="recruit-eval-type-label">역량평가</span>
                    <div className="recruit-eval-type-icon">
                      <svg viewBox="0 0 80 80" width="48" height="48">
                        <circle cx="40" cy="28" r="14" fill="none" stroke="#555555" strokeWidth="5" />
                        <path d="M18 64 C18 48, 28 46, 40 46 C52 46, 62 48, 62 64" fill="none" stroke="#555555" strokeWidth="5" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Equals Sign */}
                <div className="recruit-eval-equal-wrap">
                  <div className="recruit-eval-equal-box">=</div>
                </div>

                {/* 평가결과 활용 Content */}
                <div className="recruit-eval-use-content">
                  <ul className="recruit-eval-use-list">
                    <li>
                      <strong className="recruit-use-title">보상</strong>
                      <span className="recruit-use-desc">평가결과 연계 보상 차등</span>
                    </li>
                    <li>
                      <strong className="recruit-use-title">승진</strong>
                      <span className="recruit-use-desc">승진 투명한 반영 및 우수인재 선발</span>
                    </li>
                    <li>
                      <strong className="recruit-use-title">육성</strong>
                      <span className="recruit-use-desc">평가 피드백 반영 및 필요 역량 개발</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Reward System Card */}
        <div className="recruit-flow-section-group">
          <h2 className="recruit-section-title">보상제도</h2>
          <article className="recruit-flow-card recruit-reward-card">
            
            <div className="recruit-flow-main-content">
              <div className="recruit-reward-body">
                <div className="recruit-reward-item">
                  <div className="recruit-reward-icon-wrap">
                    <svg viewBox="0 0 100 100" width="76" height="76">
                      <circle cx="50" cy="50" r="38" fill="none" stroke="#a3a9a3" strokeWidth="6" />
                      <text x="50" y="62" fontSize="38" fontWeight="bold" fill="#2f7a5f" textAnchor="middle">₩</text>
                    </svg>
                  </div>
                  <span className="recruit-reward-label">기본급</span>
                  <span className="recruit-reward-subtext">(직급별 호봉)</span>
                </div>

                <div className="recruit-reward-plus">+</div>

                <div className="recruit-reward-item">
                  <div className="recruit-reward-icon-wrap">
                    <svg viewBox="0 0 100 100" width="76" height="76">
                      <rect x="26" y="22" width="48" height="60" rx="6" fill="none" stroke="#a3a9a3" strokeWidth="6" />
                      <path d="M40 22 V16 H60 V22" fill="none" stroke="#a3a9a3" strokeWidth="6" strokeLinecap="round" />
                      <path d="M38 52 L46 60 L62 42" fill="none" stroke="#2f7a5f" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="recruit-reward-label">제수당</span>
                  <span className="recruit-reward-subtext">(현장수당, 자격증수당,<br />특근수당, 기타 수당 등)</span>
                </div>

                <div className="recruit-reward-plus">+</div>

                <div className="recruit-reward-item">
                  <div className="recruit-reward-icon-wrap">
                    <svg viewBox="0 0 100 100" width="76" height="76">
                      <rect x="18" y="62" width="14" height="23" rx="2" fill="#a3a9a3" />
                      <rect x="38" y="46" width="14" height="39" rx="2" fill="#a3a9a3" />
                      <rect x="58" y="30" width="14" height="55" rx="2" fill="#a3a9a3" />
                      <path d="M22 64 C 40 50, 60 25, 78 20" fill="none" stroke="#2f7a5f" strokeWidth="6" strokeLinecap="round" />
                      <path d="M66 20 H78 V32" fill="none" stroke="#2f7a5f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="recruit-reward-label">인센티브</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
    </div>
  );
}
