import React, { useEffect, useRef, useState } from 'react';

const skillCategories = {
  lang: [
    { name: 'Python', pct: 85 },
    { name: 'C++', pct: 75 },
    { name: 'Oracle SQL', pct: 72 },
    { name: 'Java', pct: 65 }
  ],
  front: [
    { name: 'HTML5 / CSS3', pct: 95 },
    { name: 'JavaScript', pct: 88 },
    { name: 'Bootstrap', pct: 60 }
  ],
  back: [
    { name: 'React', pct: 30 },
    { name: 'Node.js / Express', pct: 25 },
    { name: 'MongoDB', pct: 35 },
    { name: 'Git & GitHub', pct: 80 }
  ]
};

function SkillRow({ skill }) {
  const trackRef = useRef(null);
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const targetBlocks = Math.round(skill.pct / 10);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let count = 0;
          const timer = setInterval(() => {
            count++;
            setActiveCount(count);
            if (count >= targetBlocks) clearInterval(timer);
          }, 80);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [skill.pct]);

  return (
    <div className="skill-row">
      <div className="skill-info">
        <span className="skill-name">{skill.name}</span>
        <span className="skill-pct">{skill.pct}%</span>
      </div>
      <div className="skill-meter-track" ref={trackRef}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className={`skill-meter-segment ${i < activeCount ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-label reveal visible">Capabilities</div>
      <h2 className="section-title reveal visible">
        What I <span className="grad">work with</span>
      </h2>

      <div className="skills-container">
        {/* Category 1: Languages */}
        <div className="skill-cat-card glass-card reveal visible">
          <h3>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
            </svg>
            Languages
          </h3>
          <div className="skill-items-grid">
            {skillCategories.lang.map((s) => (
              <SkillRow key={s.name} skill={s} />
            ))}
          </div>
        </div>

        {/* Category 2: Frontend */}
        <div className="skill-cat-card glass-card reveal visible">
          <h3>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
            Frontend
          </h3>
          <div className="skill-items-grid">
            {skillCategories.front.map((s) => (
              <SkillRow key={s.name} skill={s} />
            ))}
          </div>
        </div>

        {/* Category 3: Backend & Systems */}
        <div className="skill-cat-card glass-card reveal visible">
          <h3>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <ellipse cx="12" cy="5" rx="9" ry="3" />
              <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
            </svg>
            Backend &amp; Tools
          </h3>
          <div className="skill-items-grid">
            {skillCategories.back.map((s) => (
              <SkillRow key={s.name} skill={s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
