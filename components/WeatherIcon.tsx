
import React from 'react';

interface WeatherIconProps {
  condition: string;
  className?: string;
}

const WeatherIcon: React.FC<WeatherIconProps> = ({ condition, className = "w-12 h-12" }) => {
  const c = condition.toLowerCase();
  
  if (c.includes('sun') || c.includes('clear')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5" className="text-yellow-400" />
        <line x1="12" y1="1" x2="12" y2="3" className="text-yellow-400" />
        <line x1="12" y1="21" x2="12" y2="23" className="text-yellow-400" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" className="text-yellow-400" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" className="text-yellow-400" />
        <line x1="1" y1="12" x2="3" y2="12" className="text-yellow-400" />
        <line x1="21" y1="12" x2="23" y2="12" className="text-yellow-400" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" className="text-yellow-400" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" className="text-yellow-400" />
      </svg>
    );
  }
  
  if (c.includes('cloud')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19c2.5 0 4.5-2 4.5-4.5 0-2.3-1.7-4.2-3.9-4.5C17.6 7.1 15 5 12 5 9.4 5 7.2 6.5 6.2 8.8c-2.3.4-4 2.4-4 4.7 0 2.8 2.2 5 5 5h10.3z" className="text-slate-400" />
      </svg>
    );
  }

  if (c.includes('rain') || c.includes('showers')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 13v8" className="text-blue-400" />
        <path d="M8 13v8" className="text-blue-400" />
        <path d="M12 15v8" className="text-blue-400" />
        <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25" className="text-slate-400" />
      </svg>
    );
  }

  if (c.includes('storm') || c.includes('thunder')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9" className="text-slate-400" />
        <polyline points="13 11 9 17 15 17 11 23" className="text-yellow-400" />
      </svg>
    );
  }

  // Default: Cloud
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19c2.5 0 4.5-2 4.5-4.5 0-2.3-1.7-4.2-3.9-4.5C17.6 7.1 15 5 12 5 9.4 5 7.2 6.5 6.2 8.8c-2.3.4-4 2.4-4 4.7 0 2.8 2.2 5 5 5h10.3z" className="text-slate-400" />
    </svg>
  );
};

export default WeatherIcon;
