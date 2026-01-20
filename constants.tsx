
import React from 'react';

export const WIN95_TEAL = '#008080';
export const WIN95_SILVER = '#c0c0c0';
export const WIN95_BLUE = '#000080';

export const MyComputerIcon = () => (
  <div className="flex flex-col items-center gap-1 w-16 group cursor-pointer">
    <div className="w-10 h-10 bg-gray-300 border-2 border-white border-b-gray-600 border-r-gray-600 flex items-center justify-center p-1">
      <div className="w-full h-full bg-blue-100 border border-gray-600 flex items-center justify-center">
        <div className="w-4 h-4 bg-gray-400"></div>
      </div>
    </div>
    <span className="text-white text-xs px-1 bg-black/0 group-hover:bg-[#000080]">My Computer</span>
  </div>
);

export const FolderIcon = ({ name }: { name: string }) => (
  <div className="flex flex-col items-center gap-1 w-16 group cursor-pointer">
    <div className="w-10 h-10 relative">
      <div className="absolute top-0 left-0 w-4 h-2 bg-yellow-400 border border-gray-600"></div>
      <div className="absolute top-1 left-0 w-full h-8 bg-yellow-500 border border-gray-600"></div>
    </div>
    <span className="text-white text-xs px-1 bg-black/0 group-hover:bg-[#000080]">{name}</span>
  </div>
);

export const MODERATION_SUBJECTS = [
  'Forest_Grave', 'Corridor_3', 'Static_Noise', 'Unidentified_Entity', 
  'Childhood_Home', 'Basement_View', 'Old_Monitor', 'Faded_Polaroid'
];
