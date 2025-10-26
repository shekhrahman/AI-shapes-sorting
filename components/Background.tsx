
import React from 'react';

const cloudPath = "M25.5,33.5c-9.4,0-17-7.6-17-17c0-9.4,7.6-17,17-17c4.1,0,7.9,1.5,10.8,3.9c2.5-6.1,8.6-10.4,15.7-10.4 c9.4,0,17,7.6,17,17c0,1.3-0.1,2.6-0.4,3.8c2.9,0.5,5.4,2.5,6.5,5.3c2.4,0.1,4.4,2,4.4,4.4c0,2.4-2,4.4-4.4,4.4H25.5z";

export const Background: React.FC = () => (
  <div className="absolute inset-0 z-0 overflow-hidden bg-[#a0e9ff]">
    <svg width="100%" height="100%" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1440 900" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skyGradient" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#a0e9ff" />
          <stop offset="100%" stopColor="#d8f3ff" />
        </linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#skyGradient)" />
      
      <g fill="white" opacity="0.8">
        <path transform="translate(150, 200) scale(3)" d={cloudPath} />
        <path transform="translate(800, 150) scale(4)" d={cloudPath} />
        <path transform="translate(450, 280) scale(2.5)" d={cloudPath} />
        <path transform="translate(1100, 250) scale(3.5)" d={cloudPath} />
      </g>
      
      <circle cx="100" cy="120" r="60" fill="#ffd60a" opacity="0.9" />
      
      <path d="M-200 900 C 200 700, 400 850, 800 750 C 1200 650, 1300 800, 1640 700 L 1640 900 Z" fill="#70e000" opacity="0.4"/>
      <path d="M-150 900 C 300 750, 500 900, 900 800 C 1300 700, 1400 850, 1740 750 L 1740 900 Z" fill="#9ef01a" />
    </svg>
  </div>
);