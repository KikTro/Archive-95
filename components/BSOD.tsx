
import React from 'react';

interface BSODProps {
  onRestart: () => void;
}

export const BSOD: React.FC<BSODProps> = ({ onRestart }) => {
  return (
    <div className="absolute inset-0 bg-[#000080] text-white p-20 font-mono z-[5000] cursor-default select-none">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="bg-white text-[#000080] px-2 inline-block font-bold">Windows</div>
        <p className="leading-relaxed">
          A fatal exception 0E has occurred at 0028:C000B345 in VXD VMM(01) + 0000A345.
          The current application will be terminated.
        </p>
        <ul className="list-disc ml-6 space-y-2">
          <li>Press any key to terminate the current application.</li>
          <li>Press CTRL+ALT+DEL again to restart your computer. You will lose any unsaved information in all applications.</li>
        </ul>
        <p className="text-center mt-12 animate-pulse">
          Press [SPACE] to restart system...
        </p>
        <button 
          onClick={onRestart}
          className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
          autoFocus
        >
          Restart
        </button>
      </div>
    </div>
  );
};
