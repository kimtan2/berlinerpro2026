
import React, { useState } from 'react';
import { LernPaket } from '../types';
import { ChevronLeft } from './Icons';

interface WordListProps {
  lernpaket: LernPaket;
  onBackClick: () => void;
  onStartLearning: (lernpaket: LernPaket) => void;
  onStartQuiz?: (lernpaket: LernPaket) => void;
}

export default function WordList({
  lernpaket,
  onBackClick,
  onStartLearning,
  onStartQuiz
}: WordListProps) {
  const [expandedWord, setExpandedWord] = useState<string | null>(null);
  const [showModeSelection, setShowModeSelection] = useState(false);

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30 z-40" onClick={onBackClick} />

      {/* Slide-up panel */}
      <div className="fixed bottom-0 left-0 right-0 z-50 h-[85vh] flex flex-col bg-white rounded-t-3xl shadow-2xl">
        {/* Header */}
        <div className="flex-shrink-0 bg-white border-b border-gray-200 px-4 py-4 rounded-t-3xl">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackClick}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft size={20} className="text-gray-600" />
            </button>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-gray-900">
                {lernpaket.title}
              </h2>
              <p className="text-sm text-gray-600">
                {lernpaket.words.length} Wörter
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Word List */}
        <div className="flex-1 overflow-y-auto bg-gray-50 min-h-0">
          <div className="max-w-2xl mx-auto px-4 py-4 space-y-2 pb-6">
            {lernpaket.words.map((word, idx) => (
              <div key={word.id}>
                {/* Word Header Button */}
                <button
                  onClick={() => setExpandedWord(expandedWord === word.id ? null : word.id)}
                  className="w-full text-left p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 flex items-center justify-between"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
                        {idx + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-gray-900">{word.german}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{word.category}</p>
                      </div>
                    </div>
                  </div>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform duration-200 flex-shrink-0 ${expandedWord === word.id ? 'rotate-180' : ''
                      }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </button>

                {/* Word Details Dropdown */}
                {expandedWord === word.id && (
                  <div className="bg-white rounded-lg border border-blue-200 border-t-0 p-4 space-y-3">
                    {/* Uzbek Translation */}
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3 border border-blue-200">
                      <p className="text-xs font-semibold text-blue-700 mb-1">O'ZBEK</p>
                      <p className="text-lg font-bold text-blue-900">{word.uzbek}</p>
                    </div>

                    {/* Russian Translation */}
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-3 border border-purple-200">
                      <p className="text-xs font-semibold text-purple-700 mb-1">РУССКИЙ</p>
                      <p className="text-lg font-bold text-purple-900">{word.russian}</p>
                    </div>

                    {/* Examples */}
                    {word.examples.length > 0 && (
                      <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-lg p-3 border border-green-200">
                        <p className="text-xs font-semibold text-green-700 mb-2">BEISPIELE</p>
                        {word.examples.slice(0, 2).map((ex, i) => (
                          <div key={i} className="space-y-2 mb-2">
                            <div>
                              <p className="text-xs text-green-600 font-medium">🇩🇪 Deutsch</p>
                              <p className="text-sm text-gray-800 italic">{ex.german}</p>
                            </div>
                            <div>
                              <p className="text-xs text-green-600 font-medium">🇺🇿 O'zbek</p>
                              <p className="text-sm text-gray-800">{ex.uzbek}</p>
                            </div>
                            <div>
                              <p className="text-xs text-green-600 font-medium">🇷🇺 Русский</p>
                              <p className="text-sm text-gray-800">{ex.russian}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Button */}
        <div className="flex-shrink-0 bg-white border-t border-gray-200 p-4 pb-24 safe-pb">
          <div className="max-w-2xl mx-auto">
            <button
              onClick={() => setShowModeSelection(true)}
              className="w-full py-3 px-6 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white rounded-2xl font-semibold text-base transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
            >
              Prüfung starten
            </button>
          </div>
        </div>
      </div>

      {/* Mode Selection Modal */}
      {showModeSelection && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-[60] animate-in fade-in duration-200">
          <div className="bg-white w-full rounded-t-3xl p-6 pb-12 safe-pb">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">Modus wählen</h3>
              <button
                onClick={() => setShowModeSelection(false)}
                className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => {
                  onStartLearning(lernpaket);
                  setShowModeSelection(false);
                }}
                className="w-full p-4 rounded-xl bg-blue-50 border-2 border-blue-500 flex items-center gap-4 hover:bg-blue-100 transition-all active:scale-95"
              >
                <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center text-xl">
                  📝
                </div>
                <div className="text-left">
                  <div className="font-bold text-gray-900">Multiple Choice</div>
                  <div className="text-xs text-gray-600">Wähle die richtige Antwort aus 4 Optionen</div>
                </div>
              </button>

              <button
                disabled
                className="w-full p-4 rounded-xl bg-gray-50 border-2 border-gray-200 flex items-center gap-4 opacity-60 cursor-not-allowed"
              >
                <div className="w-10 h-10 rounded-full bg-gray-300 text-white flex items-center justify-center text-xl">
                  ⌨️
                </div>
                <div className="text-left">
                  <div className="font-bold text-gray-900">Schreiben</div>
                  <div className="text-xs text-gray-600">Bald verfügbar</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
