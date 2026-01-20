
import React from 'react';

interface WindowProps {
  title: string;
  onClose?: () => void;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  isActive?: boolean;
}

export const Window: React.FC<WindowProps> = ({ 
  title, 
  onClose, 
  children, 
  className = '', 
  style = {},
  isActive = true
}) => {
  return (
    <div 
      className={`win95-bg win95-border-outset p-0.5 flex flex-col shadow-2xl ${className}`}
      style={style}
    >
      <div className={`flex items-center justify-between px-1 h-6 select-none ${isActive ? 'bg-[#000080]' : 'bg-[#808080]'}`}>
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="w-3 h-3 bg-gray-300"></div>
          <span className="text-white text-xs font-bold truncate tracking-tight">{title}</span>
        </div>
        <div className="flex items-center gap-0.5">
          <button 
            className="w-4 h-4 win95-bg win95-border-outset flex items-center justify-center text-[10px] leading-none active:win95-border-inset"
            disabled
          >
            _
          </button>
          <button 
            className="w-4 h-4 win95-bg win95-border-outset flex items-center justify-center text-[10px] leading-none active:win95-border-inset"
            disabled
          >
            □
          </button>
          {onClose && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="w-4 h-4 win95-bg win95-border-outset flex items-center justify-center text-[10px] leading-none active:win95-border-inset font-bold"
            >
              X
            </button>
          )}
        </div>
      </div>
      <div className="p-2 flex-grow flex flex-col">
        {children}
      </div>
    </div>
  );
};
