import DetailTitle from '../DetailTitle.jsx';
import { benefitCategories } from '../../data/recruitBenefitsData.js';
import { Award, GraduationCap, ShieldCheck, HeartHandshake, Palmtree, Globe, Users, Home, Calendar, Gift } from 'lucide-react';

const iconMap = {
  GraduationCap: GraduationCap,
  ShieldCheck: ShieldCheck,
  HeartHandshake: HeartHandshake,
  Palmtree: Palmtree,
  Globe: Globe,
  Users: Users,
  Home: Home,
  Calendar: Calendar,
  Gift: Gift
};

export default function RecruitBenefitsIntro() {
  return (
    <div className="recruit-benefits">
      <div className="recruit-benefits-intro-header">
        <DetailTitle className="recruit-guide-heading">복리후생</DetailTitle>
      </div>

      {/* 1. Benefits Top Banner */}
      <section className="recruit-benefit-banner-section">
        <div className="recruit-benefit-banner">
          <div className="recruit-benefit-banner-icon">
            <Award />
          </div>
          <p>임직원의 행복한 삶과 건강한 성장을 위해 다양한 복리후생을 제공합니다.</p>
        </div>
      </section>

      {/* 2. Benefits 3x3 Grid */}
      <section className="recruit-benefit-grid-section" aria-label="복리후생 혜택 목록">
        <div className="recruit-benefit-grid">
          {benefitCategories.map((category) => {
            const IconComponent = iconMap[category.iconName];
            return (
              <article className="recruit-benefit-card" key={category.id}>
                <div className="recruit-benefit-card-icon">
                  {IconComponent && <IconComponent />}
                </div>
                <h3>{category.title}</h3>
                <p>{category.desc}</p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
