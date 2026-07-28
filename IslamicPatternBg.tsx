import React from 'react';

export const IslamicPatternBg: React.FC<{ className?: string; opacity?: number }> = ({ 
  className = '', 
  opacity = 0.04 
}) => {
  return (
    <div 
      className={`absolute inset-0 pointer-events-none z-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg 
        className="w-full h-full"
        style={{ opacity }}
        xmlns="http://www.w3.org/2000/svg" 
        width="100" 
        height="100" 
        viewBox="0 0 100 100"
      >
        <pattern id="islamic-star-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
          <path 
            d="M 20 0 L 25 12 L 38 12 L 28 20 L 32 32 L 20 25 L 8 32 L 12 20 L 2 12 L 15 12 Z" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="0.8" 
          />
          <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 2" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#islamic-star-pattern)" />
      </svg>
    </div>
  );
};

export const MosqueSilhouette: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full overflow-hidden text-emerald-900/10 dark:text-emerald-500/10 ${className}`}>
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-current">
        <path d="M0,120 L0,90 Q30,70 60,90 T120,90 Q150,50 180,90 T240,90 L240,120 L0,120 Z" />
        <path d="M300,120 L300,80 Q330,40 360,80 Q390,20 420,80 Q450,40 480,80 L480,120 Z" />
        {/* Crescent Dome Center */}
        <path d="M500,120 L550,70 L550,50 Q600,0 650,50 L650,70 L700,120 Z" />
        <path d="M720,120 L720,85 Q750,45 780,85 Q810,30 840,85 Q870,45 900,85 L900,120 Z" />
        <path d="M960,120 L960,90 Q990,60 1020,90 T1080,90 Q1110,60 1140,90 L1200,90 L1200,120 Z" />
      </svg>
    </div>
  );
};
