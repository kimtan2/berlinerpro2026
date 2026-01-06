import React from 'react';
import { TopicStation, LernPaket } from '../types';
import CircularLernPaket from './CircularLernPaket';

interface TopicStationCardProps {
  station: TopicStation;
  levelColor: string;
  isFirstStation: boolean;
  onLernPaketClick: (lernpaket: LernPaket) => void;
}

const gradientMap: Record<string, string> = {
  'bg-green-500': 'from-green-400 to-green-600',
  'bg-blue-500': 'from-blue-400 to-blue-600',
  'bg-yellow-500': 'from-yellow-400 to-yellow-600',
  'bg-orange-500': 'from-orange-400 to-orange-600',
  'bg-red-500': 'from-red-400 to-red-600',
};

export default function TopicStationCard({ 
  station, 
  levelColor, 
  isFirstStation, 
  onLernPaketClick 
}: TopicStationCardProps) {
  const gradient = gradientMap[levelColor] || 'from-gray-400 to-gray-600';
  const totalWords = station.lernPakete.reduce((sum, paket) => sum + paket.words.length, 0);
  const completedPackages = station.lernPakete.filter(paket => (paket.progress || 0) === 100).length;
  
  return (
    <div className="relative">
      {/* Main Package Station */}
      <div className="text-center mb-8">
        <div className={`
          inline-flex items-center justify-center w-24 h-24 rounded-3xl 
          bg-gradient-to-br ${gradient} shadow-xl mb-6 border-6 border-white
          relative z-10
        `}>
          <span className="text-4xl">{station.icon}</span>
          
          {/* Station completion ring */}
          {completedPackages === station.lernPakete.length && station.lernPakete.length > 0 && (
            <div className="absolute inset-0 rounded-3xl ring-4 ring-yellow-300 ring-opacity-60 animate-pulse"></div>
          )}
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {station.title}
        </h2>
        
        <p className="text-sm text-gray-600 max-w-xs mx-auto mb-3">
          {station.description}
        </p>
        
        <div className="inline-flex items-center space-x-3 text-xs text-gray-500">
          <span>{station.lernPakete.length} Pakete</span>
          <span>•</span>
          <span>{totalWords} Wörter</span>
          {completedPackages > 0 && (
            <>
              <span>•</span>
              <span className="text-green-600 font-medium">
                {completedPackages} abgeschlossen
              </span>
            </>
          )}
        </div>
      </div>

      {/* Lernpaket Circles arranged in path */}
      <div className="relative space-y-8">
        {station.lernPakete.map((lernpaket, index) => (
          <div key={lernpaket.id} className="relative">
            <CircularLernPaket
              lernpaket={lernpaket}
              index={index}
              isFirstInSection={isFirstStation && index === 0}
              gradient={gradient}
              onClick={() => onLernPaketClick(lernpaket)}
            />
            
            {/* Connection line to next package */}
            {index < station.lernPakete.length - 1 && (
              <div className="absolute left-1/2 top-16 w-1 h-8 bg-gray-300 rounded-full transform -translate-x-1/2 opacity-50"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}