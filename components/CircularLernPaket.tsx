import React from 'react';
import { LernPaket } from '../types';

interface CircularLernPaketProps {
  lernpaket: LernPaket;
  index: number;
  isFirstInSection: boolean;
  gradient: string;
  onClick: () => void;
}

const positions = [
  'left-1/2 -translate-x-1/2', // center
  'left-1/4 -translate-x-1/2', // left 
  'right-1/4 translate-x-1/2', // right
  'left-1/2 -translate-x-1/2', // center again
  'left-1/3 -translate-x-1/2', // slightly left
];

const lernpaketIcons = [
  '📚', '✏️', '🎯', '🔤', '💭', '🌟', '🎨', '🔍', '💡', '🎪'
];

const CircularLernPaket: React.FC<CircularLernPaketProps> = ({
  lernpaket,
  index,
  isFirstInSection,
  gradient,
  onClick
}) => {
  const progress = lernpaket.progress || 0;
  const position = positions[index % positions.length];
  const icon = lernpaketIcons[index % lernpaketIcons.length];

  // Progress circle calculation
  const circumference = 2 * Math.PI * 28; // radius = 28
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className={`relative ${position} z-10`}>
      {/* Progress Ring */}
      {progress > 0 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 64 64">
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="currentColor"
              strokeWidth="3"
              fill="transparent"
              className="text-green-400 progress-ring"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}

      {/* Main Circle Button */}
      <button
        onClick={onClick}
        className={`
          relative w-16 h-16 rounded-full bg-gradient-to-br ${gradient}
          shadow-lg border-4 border-white transform transition-all duration-200
          lesson-circle touch-manipulation float-animation
          flex items-center justify-center
          ${progress === 100 ? 'ring-4 ring-yellow-300 ring-opacity-60' : ''}
        `}
      >
        <span className="text-2xl select-none">
          {icon}
        </span>
      </button>

      {/* Start indicator for first lesson */}
      {isFirstInSection && progress === 0 && (
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="bg-white rounded-lg px-3 py-1 shadow-md border border-gray-200">
            <span className="text-xs font-semibold text-orange-600">START</span>
          </div>
          {/* Speech bubble tail */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full">
            <div className="w-2 h-2 bg-white transform rotate-45 border-l border-t border-gray-200"></div>
          </div>
        </div>
      )}

      {/* Lesson Title Tooltip on Hover/Touch - simplified for mobile */}
      <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 opacity-0 hover:opacity-100 focus:opacity-100 active:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
        <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap max-w-xs text-center shadow-lg">
          <div className="font-semibold">{lernpaket.title}</div>
          <div className="text-gray-300">{lernpaket.words.length} Wörter</div>
          {progress > 0 && (
            <div className="text-green-300">{Math.round(progress)}% abgeschlossen</div>
          )}
        </div>
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full">
          <div className="w-2 h-2 bg-gray-900 transform rotate-45"></div>
        </div>
      </div>
    </div>
  );
}

export default CircularLernPaket;