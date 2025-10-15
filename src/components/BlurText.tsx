import React, { useEffect, useState } from 'react';
import './BlurText.css';

interface BlurTextProps {
  text: string;
  className?: string;
}

const BlurText: React.FC<BlurTextProps> = ({ text, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`blur-text-container ${className}`}>
      <div className={`blur-text ${isVisible ? 'visible' : ''}`}>
        {text.split('').map((char, index) => (
          <span
            key={index}
            className="blur-text-char"
            style={{
              animationDelay: `${index * 0.1}s`,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>
    </div>
  );
};

export default BlurText;

