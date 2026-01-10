
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from './Icons';
import { levelsData } from '../lib/data';
import { Level, LernPaket } from '../types';
import WordList from './WordList';
import LernenMode from './LernenMode';
import LernenPage from './LernenPage';

export default function HomeTab() {
  const [selectedLevel, setSelectedLevel] = useState<number>(0);
  const [selectedPackage, setSelectedPackage] = useState<LernPaket | null>(null);
  const [learningMode, setLearningMode] = useState<LernPaket | null>(null);
  const [showModeSelection, setShowModeSelection] = useState(false);
  const [selectedPackageForMode, setSelectedPackageForMode] = useState<LernPaket | null>(null);
  const [packageStats, setPackageStats] = useState<Record<string, { progress: number; lastScore: number; lastMode: string; wordsPracticed: number }>>({});
  const [lernenPage, setLernenPage] = useState<LernPaket | null>(null);

  const levels = [
    { level: 'A1' as Level, title: 'Anfänger', color: 'from-emerald-500 via-emerald-400 to-emerald-300', emoji: '🌱' },
    { level: 'A2' as Level, title: 'Grundkenntnisse', color: 'from-blue-500 via-blue-400 to-blue-300', emoji: '🌿' },
    { level: 'B1' as Level, title: 'Mittelstufe', color: 'from-yellow-500 via-yellow-400 to-yellow-300', emoji: '🌳' },
    { level: 'B2' as Level, title: 'Selbstständig', color: 'from-orange-500 via-orange-400 to-orange-300', emoji: '🔥' },
    { level: 'C1' as Level, title: 'Fortgeschritten', color: 'from-red-500 via-red-400 to-red-300', emoji: '⭐' }
  ];

  const currentLevelData = levelsData.find(l => l.level === levels[selectedLevel].level);
  const currentLevelPackages = currentLevelData?.lernPakete || [];

  const totalWords = currentLevelPackages.reduce((sum, pkg) => sum + pkg.words.length, 0);
  const completedWords = currentLevelPackages.reduce((sum, pkg) => {
    return sum + Math.round((pkg.progress || 0) / 100 * pkg.words.length);
  }, 0);
  const overallProgress = totalWords > 0 ? (completedWords / totalWords) * 100 : 0;

  if (lernenPage) {
    return (
      <LernenPage
        lernpaket={lernenPage}
        onBackClick={() => setLernenPage(null)}
        onComplete={(stats) => {
          setPackageStats(prev => ({
            ...prev,
            [lernenPage.id]: {
              progress: 100,
              lastScore: stats.score,
              lastMode: stats.mode,
              wordsPracticed: stats.wordsPracticed
            }
          }));
          setLernenPage(null);
        }}
      />
    );
  }

  if (learningMode) {
    return (
      <LernenMode
        lernpaket={learningMode}
        onBackClick={() => setLearningMode(null)}
        onComplete={(stats) => {
          setPackageStats(prev => ({
            ...prev,
            [learningMode.id]: {
              progress: 100,
              lastScore: stats.score,
              lastMode: stats.mode,
              wordsPracticed: stats.wordsPracticed
            }
          }));
          setLearningMode(null);
        }}
      />
    );
  }

  return (
    <div className="min-h-full bg-gray-50 flex flex-col">
      <div className="flex-1 overflow-y-auto pb-24 safe-pb">
        <div className={`bg-gradient-to-b ${levels[selectedLevel].color} px-4 py-4 relative`}>
          <div className="flex flex-col items-center">
            <div className="flex items-center justify-between w-full mb-3">
              <button
                onClick={() => setSelectedLevel(Math.max(0, selectedLevel - 1))}
                disabled={selectedLevel === 0}
                className="p-1.5 hover:bg-white/20 rounded-lg transition disabled:opacity-30"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>

              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-md mb-1.5 border border-white/50 text-3xl mx-auto">
                  {levels[selectedLevel].emoji}
                </div>
                <h2 className="text-lg font-bold text-white">{levels[selectedLevel].level}</h2>
                <p className="text-white/80 text-xs">{levels[selectedLevel].title}</p>
              </div>

              <button
                onClick={() => setSelectedLevel(Math.min(levels.length - 1, selectedLevel + 1))}
                disabled={selectedLevel === levels.length - 1}
                className="p-1.5 hover:bg-white/20 rounded-lg transition disabled:opacity-30"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>

            <div className="flex gap-1">
              {levels.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedLevel(idx)}
                  className={`transition-all duration-300 rounded-full ${idx === selectedLevel
                    ? 'w-6 h-1.5 bg-white shadow-lg'
                    : 'w-1.5 h-1.5 bg-white/50 hover:bg-white/70'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          <h3 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-4">Lernpfad</h3>

          <div className="space-y-8">
            {currentLevelPackages.map((pkg) => {
              return (
                <div key={pkg.id} className="flex gap-4">
                  <div className="flex-1">
                    <div className="p-6 rounded-lg bg-white border border-gray-200 hover:border-gray-300 transition-all">
                      <h3 className="font-semibold text-gray-900 text-sm">{pkg.title}</h3>
                      {pkg.lektionAngabe && (
                        <p className="text-xs text-gray-500 mt-1">{pkg.lektionAngabe}</p>
                      )}
                    </div>

                    <div className="mt-2 flex gap-2">
                      <button
                        onClick={() => setSelectedPackage(pkg)}
                        className="flex-1 py-2.5 px-3 rounded-lg bg-white border border-blue-600 text-blue-600 text-xs font-semibold hover:bg-blue-50 transition-all active:scale-95"
                      >
                        Wörter
                      </button>
                      <button
                        className="flex-1 py-2.5 px-3 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-all active:scale-95 shadow-sm"
                        onClick={() => setLernenPage(pkg)}
                      >
                        Lernen
                      </button>
                      <button
                        onClick={() => {
                          setSelectedPackageForMode(pkg);
                          setShowModeSelection(true);
                        }}
                        className="flex-1 py-2.5 px-3 rounded-lg bg-white border border-blue-600 text-blue-600 text-xs font-semibold hover:bg-blue-50 transition-all active:scale-95"
                      >
                        Prüfen
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-end w-32">
                    {packageStats[pkg.id] ? (
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">{packageStats[pkg.id].lastScore}%</div>
                        <div className="text-xs text-gray-500">{packageStats[pkg.id].wordsPracticed} Wörter</div>
                        <div className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5">{packageStats[pkg.id].lastMode}</div>
                      </div>
                    ) : (
                      <div className="text-right">
                        <div className="text-xs text-gray-400 italic">Noch nicht geprüft</div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="px-4 pb-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">{levels[selectedLevel].level} Fortschritt</h3>
            <div className="flex items-end gap-3">
              <div className="flex-1">
                <div className="text-2xl font-bold text-blue-600">
                  {completedWords}
                </div>
                <div className="text-xs text-gray-600 mt-1">von {totalWords} Wörtern</div>
              </div>
              <div className="flex-1 h-12 bg-gray-100 rounded-lg flex items-end overflow-hidden">
                <div
                  className="w-full bg-gradient-to-b from-blue-400 to-blue-500 rounded-t-lg transition-all duration-500"
                  style={{ height: `${overallProgress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedPackage && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50 animate-in fade-in duration-200">
          <div className="bg-white w-full rounded-t-3xl max-h-[90vh] overflow-y-auto safe-pb">
            <WordList
              lernpaket={selectedPackage}
              onBackClick={() => setSelectedPackage(null)}
              onStartLearning={(pkg) => {
                setSelectedPackage(null);
                setLearningMode(pkg);
              }}
              onStartQuiz={() => { }}
            />
          </div>
        </div>
      )}

      {showModeSelection && selectedPackageForMode && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50 animate-in fade-in duration-200">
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
                  setLearningMode(selectedPackageForMode);
                  setShowModeSelection(false);
                  setSelectedPackageForMode(null);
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
    </div>
  );
}
