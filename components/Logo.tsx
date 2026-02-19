
import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "w-10 h-10" }) => {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" /> {/* Cyan/Teal */}
          <stop offset="100%" stopColor="#7c3aed" /> {/* Violet */}
        </linearGradient>
      </defs>
      {/* Circle Background */}
      <circle cx="50" cy="50" r="45" stroke="url(#logoGradient)" strokeWidth="3" strokeDasharray="10 5" opacity="0.3" className="animate-[spin_10s_linear_infinite]" />
      
      {/* Infinity Hanger Shape */}
      <path 
        d="M50 15 
           C 50 15, 45 15, 45 20 
           C 45 25, 55 25, 55 30
           L 55 35
           L 30 45
           C 10 55, 10 75, 30 85
           C 50 95, 70 85, 80 75
           L 55 35
           L 55 30
           C 55 25, 50 25, 50 20
           C 50 15, 50 15, 50 15 Z"
        stroke="url(#logoGradient)" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        fill="none"
        className="drop-shadow-lg"
      />
      {/* Folded Cloth Abstract */}
      <path 
        d="M30 60 L 70 60 L 60 75 L 40 75 Z" 
        fill="url(#logoGradient)" 
        opacity="0.8"
      />
    </svg>
  );
};

export default Logo;
