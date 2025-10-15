import React, { useEffect, useState } from 'react';
import './SkillsAnimation.css';

interface Skill {
  name: string;
  icon: string;
  color: string;
}

const SkillsAnimation: React.FC = () => {
  const [activeSkill, setActiveSkill] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const skills: Skill[] = [
    { name: 'React', icon: '⚛️', color: '#61dafb' },
    { name: 'GitHub', icon: '🐙', color: '#333' },
    { name: 'Kotlin', icon: '🟣', color: '#7f52ff' },
    { name: 'Firebase', icon: '🔥', color: '#ffa000' },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setActiveSkill((prev) => (prev + 1) % skills.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [isVisible, skills.length]);

  return (
    <div className={`skills-animation ${isVisible ? 'visible' : ''}`}>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <div
            key={skill.name}
            className={`skill-item ${activeSkill === index ? 'active' : ''}`}
            style={{
              '--skill-color': skill.color,
              '--delay': `${index * 0.2}s`,
            } as React.CSSProperties}
          >
            <div className="skill-icon">{skill.icon}</div>
            <div className="skill-name">{skill.name}</div>
            <div className="skill-glow" />
          </div>
        ))}
      </div>
      
      <div className="skills-description">
        <div className={`description-text ${activeSkill === 0 ? 'show' : ''}`}>
          React - Thư viện JavaScript cho việc xây dựng giao diện người dùng
        </div>
        <div className={`description-text ${activeSkill === 1 ? 'show' : ''}`}>
          GitHub - Nền tảng lưu trữ và quản lý mã nguồn phiên bản
        </div>
        <div className={`description-text ${activeSkill === 2 ? 'show' : ''}`}>
          Kotlin - Ngôn ngữ lập trình hiện đại cho Android và backend
        </div>
        <div className={`description-text ${activeSkill === 3 ? 'show' : ''}`}>
          Firebase - Nền tảng phát triển ứng dụng di động và web
        </div>
      </div>
    </div>
  );
};

export default SkillsAnimation;

