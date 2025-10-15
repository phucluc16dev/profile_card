import React from 'react';
import './App.css';
import GalaxyBackground from './components/GalaxyBackground';
import BlurText from './components/BlurText';
import SkillsAnimation from './components/SkillsAnimation';

function App() {
  return (
    <div className="App">
      <GalaxyBackground />
      <div className="profile-container">
        <div className="profile-content">
          <BlurText text="Nguyễn Văn A" className="name-text" />
          <p className="title">Full Stack Developer</p>
          <p className="description">
            Tôi là một lập trình viên đam mê công nghệ, có kinh nghiệm trong việc phát triển 
            ứng dụng web và mobile. Luôn học hỏi và cập nhật những công nghệ mới nhất.
          </p>
          
          <div className="skills-section">
            <h3>Kỹ năng của tôi</h3>
            <SkillsAnimation />
          </div>
          
          <div className="contact-section">
            <div className="contact-item">
              <span className="contact-label">Email:</span>
              <span className="contact-value">your.email@example.com</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">Phone:</span>
              <span className="contact-value">+84 123 456 789</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">Location:</span>
              <span className="contact-value">Hồ Chí Minh, Việt Nam</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
