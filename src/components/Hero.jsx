import { assets } from '../data/homeContent.js';

export default function Hero() {
  return (
    <section className="hero" id="company" aria-label="태일씨앤티 메인">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        poster={assets.heroPoster}
      >
        <source src={assets.heroWebm} type="video/webm" />
        <source src={assets.heroVideo} type="video/mp4" />
      </video>
      <div className="hero-dim" />
      <div className="hero-content">
        <p>BUILDING TOMORROW</p>
        <h1>
          <span>더 나은 </span>
          <span className="outline-text">미래</span>
          <span>를</span>
          <br />
          <span className="outline-text">건설</span>
          <span>하고자 합니다</span>
        </h1>
      </div>
      <a className="scroll-cue" href="#partners" aria-label="다음 섹션으로 이동">
        <span>Scroll</span>
        <i />
      </a>
    </section>
  );
}
