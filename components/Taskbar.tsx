
import React, { useState, useEffect } from 'react';

export const Taskbar: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-10 win95-bg win95-border-outset flex items-center px-1 gap-1 z-[2000] mt-auto">
      <button className="flex items-center gap-1 px-2 h-7 win95-border-outset active:win95-border-inset font-bold text-sm">
        <div className="w-4 h-4 bg-gray-400"></div>
        Start
      </button>
      
      <div className="flex-grow"></div>
      
      <div className="h-7 win95-border-inset px-2 flex items-center gap-2 text-sm bg-[#c0c0c0]">
        <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-gray-600"></div>
            <div className="w-3 h-3 bg-gray-600"></div>
        </div>
        <span>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      </div>
    </div>
  );
};
