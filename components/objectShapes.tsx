
import React from 'react';

interface ShapeComponentProps {
  mode?: 'outline' | 'default';
  className?: string;
  style?: React.CSSProperties;
}

const renderOutline = (path: string, viewBox: string, className?: string) => (
  <svg viewBox={viewBox} className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d={path} stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeDasharray="8 6" />
  </svg>
);

export const Pizza: React.FC<ShapeComponentProps> = ({ mode, className, style }) => {
  if (mode === 'outline') return renderOutline("M95,50C95,74.85,74.85,95,50,95C25.15,95,5,74.85,5,50C5,25.15,25.15,5,50,5C74.85,5,95,25.15,95,50Z", "0 0 100 100", className);
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="pizzaCrust" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.8" stopColor="#FBC02D"/>
          <stop offset="1" stopColor="#E6A100"/>
        </radialGradient>
        <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
            <feOffset dx="1" dy="2" result="offsetblur"/>
            <feMerge>
                <feMergeNode/>
                <feMergeNode in="SourceGraphic"/>
            </feMerge>
        </filter>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#pizzaCrust)" />
      <circle cx="50" cy="50" r="40" fill="#E53935" />
      <circle cx="50" cy="50" r="38" fill="#FFEB3B" opacity="0.8" />
      <g filter="url(#dropShadow)">
        <circle cx="35" cy="35" r="7" fill="#D84315"/>
        <circle cx="65" cy="35" r="7" fill="#D84315"/>
        <circle cx="50" cy="65" r="7" fill="#D84315"/>
        <circle cx="28" cy="58" r="5" fill="#D84315"/>
        <circle cx="72" cy="58" r="5" fill="#D84315"/>
      </g>
    </svg>
  );
};

export const GiftBox: React.FC<ShapeComponentProps> = ({ mode, className, style }) => {
  if (mode === 'outline') return renderOutline("M10,10 H90 V90 H10Z", "0 0 100 100", className);
  return (
     <svg viewBox="0 0 100 100" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="boxFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#42A5F5"/>
            <stop offset="100%" stopColor="#1976D2"/>
        </linearGradient>
        <linearGradient id="ribbonFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EF5350"/>
            <stop offset="100%" stopColor="#C62828"/>
        </linearGradient>
      </defs>
      <rect x="10" y="10" width="80" height="80" rx="5" fill="url(#boxFill)" stroke="#0D47A1" strokeWidth="2"/>
      <rect x="42" y="10" width="16" height="80" fill="url(#ribbonFill)"/>
      <rect x="10" y="42" width="80" height="16" fill="url(#ribbonFill)"/>
      <path d="M50,42 C 65,30 75,20 70,10 C 60,0 50,15 50,25 C 50,15 40,0 30,10 C 25,20 35,30 50,42 Z" fill="url(#ribbonFill)"/>
    </svg>
  );
};

export const Kite: React.FC<ShapeComponentProps> = ({ mode, className, style }) => {
  if (mode === 'outline') return renderOutline("M50,0 L95,50 L50,100 L5,50 Z", "0 0 100 100", className);
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="kiteFill" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFEE58"/>
          <stop offset="100%" stopColor="#FBC02D"/>
        </linearGradient>
      </defs>
      <path d="M50,0 L95,50 L50,100 L5,50 Z" fill="url(#kiteFill)" stroke="#C62828" strokeWidth="3"/>
      <path d="M50,0 L50,100 M5,50 L95,50" stroke="#C62828" strokeWidth="2"/>
      <path d="M45 95 C 40 105, 30 100, 35 90" fill="#EF5350" />
      <path d="M55 95 C 60 105, 70 100, 65 90" fill="#42A5F5" />
    </svg>
  );
};

export const ChocolateBar: React.FC<ShapeComponentProps> = ({ mode, className, style }) => {
  if (mode === 'outline') return renderOutline("M15,5 H85 V95 H15Z", "0 0 100 100", className);
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="choc" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6D4C41"/>
                <stop offset="100%" stopColor="#4E342E"/>
            </linearGradient>
            <filter id="chocShine">
                <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur"/>
                <feOffset in="blur" dx="2" dy="2" result="offsetBlur"/>
                <feSpecularLighting in="blur" surfaceScale="5" specularConstant=".75" specularExponent="20" lightingColor="#FFF" result="specOut">
                    <fePointLight x="-5000" y="-10000" z="20000"/>
                </feSpecularLighting>
                <feComposite in="specOut" in2="SourceAlpha" operator="in" result="specOut"/>
                <feComposite in="SourceGraphic" in2="specOut" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="litPaint"/>
                <feMerge>
                    <feMergeNode in="offsetBlur"/>
                    <feMergeNode in="litPaint"/>
                </feMerge>
            </filter>
        </defs>
        <rect x="15" y="5" width="70" height="90" rx="8" fill="url(#choc)" filter="url(#chocShine)"/>
        <path d="M15,25 H85 M15,45 H85 M15,65 H85 M15,85 H85 M35,5 V95 M50,5 V95 M65,5 V95" stroke="#3E2723" strokeWidth="2" opacity="0.5"/>
    </svg>
  );
};

export const Starfish: React.FC<ShapeComponentProps> = ({ mode, className, style }) => {
  if (mode === 'outline') return renderOutline("M50,2 L61,35 L98,35 L68,57 L79,90 L50,70 L21,90 L32,57 L2,35 L39,35 Z", "0 0 100 100", className);
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="starfishGradient" cx="0.5" cy="0.5" r="0.7">
          <stop offset="0%" stopColor="#FF7043" />
          <stop offset="100%" stopColor="#F4511E" />
        </radialGradient>
      </defs>
      <path d="M50,2 L61,35 L98,35 L68,57 L79,90 L50,70 L21,90 L32,57 L2,35 L39,35 Z" fill="url(#starfishGradient)" stroke="#BF360C" strokeWidth="2"/>
      <circle cx="50" cy="50" r="3" fill="#BF360C"/>
      <circle cx="50" cy="18" r="2" fill="#F4511E" opacity="0.7"/>
      <circle cx="35" cy="75" r="2" fill="#F4511E" opacity="0.7"/>
      <circle cx="65" cy="75" r="2" fill="#F4511E" opacity="0.7"/>
      <circle cx="28" cy="45" r="2" fill="#F4511E" opacity="0.7"/>
      <circle cx="72" cy="45" r="2" fill="#F4511E" opacity="0.7"/>
    </svg>
  );
};

export const Honeycomb: React.FC<ShapeComponentProps> = ({ mode, className, style }) => {
  if (mode === 'outline') return renderOutline("M50,2 L93,25 V75 L50,98 L7,75 V25 Z", "0 0 100 100", className);
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="honeyGradient" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFCA28" />
          <stop offset="100%" stopColor="#FFA000" />
        </linearGradient>
      </defs>
      <path d="M50,2 L93,25 V75 L50,98 L7,75 V25 Z" fill="url(#honeyGradient)" />
      <path d="M50,2 L93,25 V75 L50,98 L7,75 V25 Z" fill="transparent" stroke="#795548" strokeWidth="4"/>
      <path d="M50,2 L93,25 V75 L50,98 L7,75 V25 Z" fill="url(#honeyGradient)" transform="scale(0.8)" transform-origin="center" />
    </svg>
  );
};

export const StopSign: React.FC<ShapeComponentProps> = ({ mode, className, style }) => {
  if (mode === 'outline') return renderOutline("M30,5 L70,5 L95,30 V70 L70,95 H30 L5,70 V30 Z", "0 0 100 100", className);
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
      <path d="M30,5 L70,5 L95,30 V70 L70,95 H30 L5,70 V30 Z" fill="#D32F2F" stroke="#FFFFFF" strokeWidth="5"/>
      <text x="50" y="62" textAnchor="middle" fontSize="38" fontWeight="bold" fill="white" fontFamily="Arial, sans-serif">STOP</text>
    </svg>
  );
};

export const Birdhouse: React.FC<ShapeComponentProps> = ({ mode, className, style }) => {
  if (mode === 'outline') return renderOutline("M50,5 L95,40 V95 H5 V40 Z", "0 0 100 100", className);
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="woodGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A1887F"/>
            <stop offset="100%" stopColor="#795548"/>
        </linearGradient>
         <linearGradient id="roofGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6D4C41"/>
            <stop offset="100%" stopColor="#4E342E"/>
        </linearGradient>
      </defs>
      <path d="M5,40 H95 V95 H5Z" fill="url(#woodGradient)" />
      <path d="M50,5 L98,42 H2Z" fill="url(#roofGradient)" />
      <circle cx="50" cy="60" r="12" fill="#3E2723" />
      <rect x="42" y="75" width="16" height="15" rx="2" fill="#8D6E63" />
    </svg>
  );
};
