import React from 'react';
import { LevelData, LernPaket } from '../types';
import CircularLernPaket from './CircularLernPaket';

interface TopicSectionProps {
  levelData: LevelData;
  isFirstSection: boolean;
  onLernPaketClick: (lernpaket: LernPaket) => void;
}

const levelGradients: Record<string, string> = {
  A1: 'from-green-400 to-green-600',
  A2: 'from-blue-400 to-blue-600', 
  B1: 'from-yellow-400 to-yellow-600',
  B2: 'from-orange-400 to-orange-600',
  C1: 'from-red-400 to-red-600',
};

const levelEmojis: Record<string, string> = {
  A1: '🌱',
  A2: '🌿', 
  B1: '🌳',
  B2: '🏔️',
  C1: '⭐',
};

export default function TopicSection({ 
  levelData, 
  isFirstSection,
  onLernPaketClick 
}: TopicSectionProps) {
  const gradient = levelGradients[levelData.level];
  const emoji = levelEmojis[levelData.level];
  
  return (
    <div className="relative">
      {/* Topic Header */}
      <div className="text-center mb-8">
        <div className={`
          inline-flex items-center justify-center w-16 h-16 rounded-2xl 
          bg-gradient-to-br ${gradient} shadow-lg mb-4 border-4 border-white
        `}>
          <span className="text-2xl">{emoji}</span>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {levelData.level} - {levelData.title}
        </h2>
        
        <p className="text-sm text-gray-600 max-w-xs mx-auto mb-2">
          {levelData.description}
        </p>
        
        <div className="inline-flex items-center space-x-2 text-xs text-gray-500">
          <span>{levelData.lernPakete.length} Lernpakete</span>
          <span>•</span>
          <span>
            {levelData.lernPakete.reduce((sum, paket) => sum + paket.words.length, 0)} Wörter
          </span>
        </div>
      </div>

      {/* Lernpakete Circles */}
      <div className="relative space-y-6">
        {levelData.lernPakete.map((lernpaket, index) => (
          <CircularLernPaket
            key={lernpaket.id}
            lernpaket={lernpaket}
            index={index}
            isFirstInSection={index === 0}
            gradient={gradient}
            onClick={() => onLernPaketClick(lernpaket)}
          />
        ))}
      </div>
    </div>
  );
}