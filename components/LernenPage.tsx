import React, { useState, useEffect, useCallback } from 'react';
import { LernPaket, WordCard } from '../types';
import { ChevronLeft, Clock, Zap, VolumeUp } from './Icons';

interface LernenPageProps {
  lernpaket: LernPaket;
  onBackClick: () => void;
  onComplete?: (stats: { score: number; wordsPracticed: number; mode: string }) => void;
}

interface QuizOption {
  label: string;
  text: string;
  isCorrect: boolean;
}

// Fisher-Yates shuffle algorithm for unbiased randomization
function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

type Phase = 'roulette' | 'quiz' | 'completed';

export default function LernenPage({ lernpaket, onBackClick, onComplete }: LernenPageProps) {
  const [phase, setPhase] = useState<Phase>('roulette');
  const [selectedWords, setSelectedWords] = useState<WordCard[]>([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [points, setPoints] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [quizOptions, setQuizOptions] = useState<QuizOption[]>([]);
  const [isCorrect, setIsCorrect] = useState(false);

  // Roulette animation state
  const [rouletteIndex, setRouletteIndex] = useState(0);
  const [rouletteSpeed, setRouletteSpeed] = useState(50);
  const [rouletteOpacity, setRouletteOpacity] = useState(1);

  const allWords = lernpaket.words;
  const currentWord = selectedWords[currentWordIndex];

  // Timer (only during quiz phase)
  useEffect(() => {
    if (phase !== 'quiz') return;

    const interval = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  // Roulette animation effect
  useEffect(() => {
    if (phase !== 'roulette') return;

    const startTime = Date.now();
    const duration = 2000; // 2 seconds

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Speed slows down over time (exponential decay)
      const newSpeed = 50 + Math.pow(progress, 2) * 450; // 50ms to 500ms
      setRouletteSpeed(newSpeed);

      // Cycle through words
      setRouletteIndex(prev => (prev + 1) % allWords.length);

      // Fade effect at the end
      if (progress > 0.8) {
        setRouletteOpacity(1 - (progress - 0.8) * 5);
      }

      if (progress < 1) {
        setTimeout(animate, newSpeed);
      } else {
        // Animation complete - select 5 random words
        const wordsToSelect = Math.min(5, allWords.length);
        const shuffled = shuffleArray(allWords);
        const selected = shuffled.slice(0, wordsToSelect);
        setSelectedWords(selected);
        setPhase('quiz');
        generateQuizOptions(selected[0]);
      }
    };

    // Start animation
    const timeout = setTimeout(animate, 50);
    return () => clearTimeout(timeout);
  }, [phase, allWords]);

  const generateQuizOptions = useCallback((word: WordCard) => {
    const options: QuizOption[] = [];
    let allOptionTexts: string[] = [];

    if (word.multipleChoiceOptions?.uzbek?.length >= 3) {
      const wrongOptions = shuffleArray([...word.multipleChoiceOptions.uzbek]).slice(0, 3);
      allOptionTexts = [word.uzbek, ...wrongOptions];
    } else {
      const otherWords = allWords
        .filter(w => w.id !== word.id)
        .map(w => w.uzbek);
      const randomDistractors = shuffleArray(otherWords).slice(0, 3);

      while (randomDistractors.length < 3) {
        randomDistractors.push('Option ' + (randomDistractors.length + 1));
      }

      allOptionTexts = [word.uzbek, ...randomDistractors];
    }

    const shuffledOptions = shuffleArray(allOptionTexts);

    shuffledOptions.forEach((text, index) => {
      options.push({
        label: String.fromCharCode(65 + index),
        text: text,
        isCorrect: text === word.uzbek
      });
    });

    setQuizOptions(options);
  }, [allWords]);

  // Generate quiz options when word changes
  useEffect(() => {
    if (phase === 'quiz' && currentWord) {
      generateQuizOptions(currentWord);
    }
  }, [currentWordIndex, phase, currentWord, generateQuizOptions]);

  const handleAnswerSelect = (option: QuizOption) => {
    if (showFeedback) return;

    setSelectedAnswer(option.label);
    setIsCorrect(option.isCorrect);
    setShowFeedback(true);

    if (option.isCorrect) {
      setPoints(prev => prev + 10);
    }
  };

  const handleNext = () => {
    if (!selectedAnswer || !showFeedback) return;

    if (currentWordIndex < selectedWords.length - 1) {
      setCurrentWordIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setPhase('completed');
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleRestart = () => {
    setPhase('roulette');
    setSelectedWords([]);
    setCurrentWordIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setPoints(0);
    setTimeElapsed(0);
    setRouletteIndex(0);
    setRouletteSpeed(50);
    setRouletteOpacity(1);
  };

  const playAudio = (text: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      window.speechSynthesis.speak(utterance);
    }
  };

  // Roulette Phase
  if (phase === 'roulette') {
    return (
      <div className="fixed inset-0 z-[100] bg-gradient-to-br from-indigo-900 via-purple-900 to-violet-900 flex flex-col items-center justify-center pt-safe">
        <div className="absolute top-4 left-4">
          <button
            onClick={onBackClick}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            <ChevronLeft size={20} className="text-white" />
          </button>
        </div>

        <div className="text-center px-4">
          <h2 className="text-2xl font-bold text-white mb-2 animate-pulse">
            🎰 LERNEN
          </h2>
          <p className="text-white/60 text-sm mb-8">Wähle deine Wörter...</p>

          {/* Roulette display */}
          <div 
            className="relative w-72 h-32 mx-auto bg-white/10 rounded-2xl border-4 border-white/30 overflow-hidden backdrop-blur-sm"
            style={{ opacity: rouletteOpacity }}
          >
            {/* Side blur gradients */}
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-transparent to-indigo-900 z-10 pointer-events-none" />
            
            {/* Current word */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div 
                className="text-center transition-all"
                style={{ 
                  transform: `scale(${1.2 - rouletteSpeed / 1000})`,
                  filter: `blur(${Math.max(0, (rouletteSpeed - 100) / 100)}px)`
                }}
              >
                <p className="text-3xl font-bold text-white mb-1">
                  {allWords[rouletteIndex]?.german || '...'}
                </p>
                <p className="text-lg text-white/70">
                  {allWords[rouletteIndex]?.uzbek || '...'}
                </p>
              </div>
            </div>
          </div>

          {/* Loading indicator */}
          <div className="mt-8 flex justify-center gap-2">
            {[0, 1, 2, 3, 4].map(i => (
              <div 
                key={i}
                className="w-3 h-3 bg-white/50 rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Completed Phase
  if (phase === 'completed') {
    const accuracy = Math.round((points / 10 / selectedWords.length) * 100);

    return (
      <div className="fixed inset-0 z-[100] bg-gradient-to-br from-green-50 to-blue-50 flex flex-col pt-safe">
        <div className="flex-1 overflow-y-auto p-4 pb-24 flex flex-col items-center justify-center">
          <div className="w-full max-w-sm space-y-6">
            <div className="text-center mb-4">
              <span className="text-4xl">🎉</span>
              <h2 className="text-2xl font-bold text-gray-900 mt-2">Gut gemacht!</h2>
            </div>

            <div className="flex justify-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white shadow-lg">
                <div className="text-center">
                  <div className="text-5xl font-bold">{accuracy}</div>
                  <div className="text-sm">%</div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-green-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Richtige Antworten</p>
                    <p className="text-xl font-bold text-gray-900">{Math.round(points / 10)}/{selectedWords.length}</p>
                  </div>
                  <span className="text-3xl">✓</span>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-blue-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Zeit</p>
                    <p className="text-xl font-bold text-gray-900">{formatTime(timeElapsed)}</p>
                  </div>
                  <span className="text-3xl">🕐</span>
                </div>
              </div>
            </div>

            <div className="pt-4 space-y-2">
              <button
                onClick={handleRestart}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors active:scale-95"
              >
                Nochmal versuchen
              </button>
              <button
                onClick={() => {
                  if (onComplete) {
                    onComplete({
                      score: accuracy,
                      wordsPracticed: selectedWords.length,
                      mode: 'Lernen'
                    });
                  }
                  onBackClick();
                }}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg transition-colors active:scale-95"
              >
                Zurück zur Übersicht
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Phase
  const progress = ((currentWordIndex + 1) / selectedWords.length) * 100;

  return (
    <div className="fixed inset-0 z-[100] bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 flex flex-col">
      {/* Header */}
      <div className="bg-white/95 backdrop-blur-md border-b border-gray-200 z-10 pt-safe">
        <div className="max-w-mobile mx-auto">
          <div className="flex items-center gap-3 p-4 pb-2">
            <button
              onClick={onBackClick}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft size={20} className="text-gray-600" />
            </button>
            <div className="flex-1">
              <h2 className="text-sm font-semibold text-gray-900">
                Lernen: {lernpaket.title}
              </h2>
            </div>
          </div>

          {/* Stats bar */}
          <div className="flex items-center justify-between px-4 pb-3">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 bg-blue-100 px-3 py-1.5 rounded-full">
                <Clock size={14} className="text-blue-600" />
                <span className="text-sm font-bold text-blue-700">{formatTime(timeElapsed)}</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-purple-100 px-3 py-1.5 rounded-full">
              <Zap size={14} className="text-purple-600" />
              <span className="text-sm font-bold text-purple-700">
                {currentWordIndex + 1}/{selectedWords.length}
              </span>
            </div>
          </div>

          {/* 5-word progress indicator */}
          <div className="px-4 pb-3">
            <div className="flex justify-center gap-2">
              {selectedWords.map((word, idx) => (
                <div
                  key={word.id}
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold
                    transition-all duration-300 border-2
                    ${idx < currentWordIndex 
                      ? 'bg-green-500 border-green-600 text-white scale-90' 
                      : idx === currentWordIndex 
                        ? 'bg-purple-500 border-purple-600 text-white scale-110 shadow-lg' 
                        : 'bg-gray-200 border-gray-300 text-gray-500'
                    }
                  `}
                  title={word.german}
                >
                  {idx < currentWordIndex ? '✓' : idx + 1}
                </div>
              ))}
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full h-1.5 bg-gray-200">
            <div
              className="h-full bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Quiz content */}
      <div className="flex-1 overflow-y-auto p-4 pb-6">
        <div className="w-full max-w-md mx-auto space-y-4">
          {/* Question card */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 text-center">
            <div className="inline-block px-4 py-1.5 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold mb-3">
              Übersetze ins Usbekisch
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2">
              {currentWord?.german}
              <button 
                onClick={(e) => currentWord && playAudio(currentWord.german, e)}
                className="p-1.5 rounded-full hover:bg-gray-100 text-purple-600 transition-colors"
                aria-label="Aussprache anhören"
              >
                <VolumeUp size={20} />
              </button>
            </h3>
            {currentWord?.examples && currentWord.examples.length > 0 && (
              <div className="flex items-center justify-center gap-2 mt-2">
                <p className="text-xs text-gray-600 italic">
                  "{currentWord.examples[0].german}"
                </p>
                <button 
                  onClick={(e) => playAudio(currentWord.examples[0].german, e)}
                  className="p-1 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
                  aria-label="Beispiel anhören"
                >
                  <VolumeUp size={14} />
                </button>
              </div>
            )}
          </div>

          {/* Answer options */}
          <div className="space-y-2.5">
            {quizOptions
              .filter((option) => {
                if (!showFeedback) return true;
                return option.label === selectedAnswer || option.isCorrect;
              })
              .map((option) => {
                const baseClass = "w-full p-3 rounded-xl flex items-center gap-3 transition-all duration-200 text-left";

                let className = baseClass;
                if (!showFeedback) {
                  className = `${baseClass} bg-white border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 active:scale-98`;
                } else {
                  if (selectedAnswer === option.label) {
                    if (option.isCorrect) {
                      className = `${baseClass} bg-green-500 border-2 border-green-600 text-white scale-105 shadow-lg`;
                    } else {
                      className = `${baseClass} bg-red-500 border-2 border-red-600 text-white`;
                    }
                  } else if (option.isCorrect && showFeedback) {
                    className = `${baseClass} bg-green-100 border-2 border-green-500 scale-105`;
                  } else {
                    className = `${baseClass} bg-gray-100 border-2 border-gray-300 opacity-60`;
                  }
                }

                return (
                  <button
                    key={option.label}
                    onClick={() => handleAnswerSelect(option)}
                    disabled={showFeedback}
                    className={className}
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0 ${!showFeedback
                        ? 'bg-gray-100 text-gray-700'
                        : selectedAnswer === option.label
                          ? option.isCorrect
                            ? 'bg-white/30 text-white'
                            : 'bg-white/30 text-white'
                          : option.isCorrect && showFeedback
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-200 text-gray-500'
                      }`}>
                      {option.label}
                    </div>
                    <span className="text-lg font-medium">{option.text}</span>
                    {showFeedback && option.isCorrect && (
                      <span className="ml-auto text-green-500">✓</span>
                    )}
                    {showFeedback && !option.isCorrect && selectedAnswer === option.label && (
                      <span className="ml-auto text-red-500">✗</span>
                    )}
                  </button>
                );
              })}
          </div>

          {/* Feedback */}
          {showFeedback && (
            <div className={`mt-6 p-5 rounded-xl ${isCorrect
                ? 'bg-green-100 border-2 border-green-300'
                : 'bg-red-100 border-2 border-red-300'
              }`}>
              <div className={`text-center ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                {isCorrect
                  ? 'Richtig! Gut gemacht!'
                  : `Falsch. Die richtige Antwort ist: ${quizOptions.find(o => o.isCorrect)?.text}`
                }
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom button */}
      <div className="p-4 bg-white border-t border-gray-200 pb-safe">
        <div className="flex justify-center max-w-mobile mx-auto">
          <button
            onClick={handleNext}
            disabled={!selectedAnswer || !showFeedback}
            className={`px-8 py-3 rounded-xl font-semibold transition-all duration-200 ${!selectedAnswer || !showFeedback
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-purple-500 hover:bg-purple-600 text-white shadow-lg transform hover:scale-105'
              }`}
          >
            {!showFeedback ? 'Wähle eine Antwort' : (currentWordIndex < selectedWords.length - 1 ? 'Weiter' : 'Fertig')}
          </button>
        </div>
      </div>
    </div>
  );
}
