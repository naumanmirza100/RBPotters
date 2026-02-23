import React from 'react';

const SDGColors = {
  1: '#E5243B',
  2: '#DDA63A',
  3: '#4C9F38',
  4: '#C5192D',
  5: '#FF3A21',
  6: '#26BDE2',
  7: '#FCC30B',
  8: '#A21942',
  9: '#FD6925',
  10: '#DD1367',
  11: '#FD9D24',
  12: '#BF8B2E',
  13: '#3F7E44',
  14: '#0A97D9',
  15: '#56C02B',
  16: '#00689D',
  17: '#19486A'
};

const SDGBadge = ({ sdg, label, className = '' }) => {
  const color = SDGColors[sdg] || '#000000';

  return (
    <div 
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-white text-xs font-bold shadow-sm hover:shadow-md transition-shadow cursor-default ${className}`}
      style={{ backgroundColor: color }}
    >
      <div className="bg-white/20 px-1.5 py-0.5 rounded text-[10px] backdrop-blur-sm">
        {sdg}
      </div>
      <span className="tracking-tight">{label}</span>
    </div>
  );
};

export default SDGBadge;