import React, { useState, useRef } from 'react';
import { WordCard } from '../types';

interface FlippableCardProps {
  word: WordCard;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}

export default function FlippableCard({ word, onSwipeLeft, onSwipeRight }: FlippableCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX);
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const currentXPos = e.touches[0].clientX;
    setCurrentX(currentXPos - startX);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    
    const threshold = 100;
    
    if (Math.abs(currentX) > threshold) {
      if (currentX > 0) {
        onSwipeRight?.();
      } else {
        onSwipeLeft?.();
      }
    }
    
    setCurrentX(0);
    setIsDragging(false);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setStartX(e.clientX);
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const currentXPos = e.clientX;
    setCurrentX(currentXPos - startX);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    
    const threshold = 100;
    
    if (Math.abs(currentX) > threshold) {
      if (currentX > 0) {
        onSwipeRight?.();
      } else {
        onSwipeLeft?.();
      }
    }
    
    setCurrentX(0);
    setIsDragging(false);
  };

  const handleCardClick = () => {
    if (!isDragging && Math.abs(currentX) < 10) {
      setIsFlipped(!isFlipped);
    }
  };

  return (
    <div className="w-full flex justify-center items-center px-4 py-8">
      <div
        ref={cardRef}
        className="relative w-full max-w-sm h-96 cursor-pointer transform transition-all duration-300 mx-auto"
        style={{
          transform: `translateX(${currentX}px) ${isDragging ? 'scale(1.05)' : ''}`,
          opacity: isDragging ? 0.9 : 1,
        }}
        onClick={handleCardClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Card container with flip animation */}
        <div
          className={`relative w-full h-full transform-style-preserve-3d transition-transform duration-600 ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front side - German word */}
          <div
            className="absolute inset-0 w-full h-full backface-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-2xl"
          >
            <div className="flex flex-col items-center justify-center h-full text-white p-4">
              <div className="text-center">
                <h2 className="text-xl font-bold mb-2">{word.german}</h2>
                <div className="w-12 h-0.5 bg-white/30 mx-auto mb-2 rounded-full"></div>
                <p className="text-blue-100 text-sm mb-3">Deutsch</p>
                <div className="text-xs text-white/70 bg-white/20 px-2 py-0.5 rounded-full inline-block">
                  {word.category}
                </div>
              </div>
              <div className="absolute bottom-2 text-white/60 text-xs">
                Tippen zum Umdrehen
              </div>
            </div>
          </div>

          {/* Back side - Translations and examples */}
          <div
            className="absolute inset-0 w-full h-full backface-hidden rounded-2xl bg-gradient-to-br from-green-500 to-teal-600 shadow-2xl"
            style={{ 
              transform: 'rotateY(180deg)' 
            }}
          >
            <div className="flex flex-col h-full text-white p-3">
              <div className="flex-1">
                <h3 className="text-sm font-bold mb-3 text-center">{word.german}</h3>
                
                {/* Translations */}
                <div className="space-y-2 mb-3">
                  <div className="bg-white/20 rounded-lg p-2">
                    <div className="text-green-100 text-xs mb-0.5">O'zbek</div>
                    <div className="text-sm font-semibold">{word.uzbek}</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-2">
                    <div className="text-green-100 text-xs mb-0.5">Русский</div>
                    <div className="text-sm font-semibold">{word.russian}</div>
                  </div>
                </div>

                {/* Examples */}
                <div className="bg-white/20 rounded-lg p-2">
                  <div className="text-green-100 text-xs mb-2">Beispiele</div>
                  <div className="space-y-2">
                    {word.examples.slice(0, 1).map((example, index) => (
                      <div key={index} className="space-y-0.5">
                        <div className="text-xs leading-tight font-medium">
                          🇩🇪 {example.german}
                        </div>
                          <>
                            <div className="text-xs leading-tight text-green-100">
                              🇺🇿 {example.uzbek}
                            </div>
                            <div className="text-xs leading-tight text-green-100">
                              🇷🇺 {example.russian}
                            </div>
                          </>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="text-white/60 text-xs text-center mt-2">
                Tippen zum Zurückdrehen
              </div>
            </div>
          </div>
        </div>

        {/* Swipe indicators */}
        {isDragging && (
          <>
            <div
              className={`absolute top-1/2 left-4 transform -translate-y-1/2 transition-opacity duration-200 ${
                currentX > 50 ? 'opacity-100' : 'opacity-30'
              }`}
            >
              <div className="bg-green-500 text-white px-3 py-2 rounded-lg text-sm font-semibold">
                Verstanden!
              </div>
            </div>
            <div
              className={`absolute top-1/2 right-4 transform -translate-y-1/2 transition-opacity duration-200 ${
                currentX < -50 ? 'opacity-100' : 'opacity-30'
              }`}
            >
              <div className="bg-red-500 text-white px-3 py-2 rounded-lg text-sm font-semibold">
                Nochmal
              </div>
            </div>
          </>
        )}
      </div>

    </div>
  );
}