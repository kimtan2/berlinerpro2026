import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { levelsData } from '../lib/data';
import Image from './ui/Image';

export default function IchTab() {
  const { user } = useAuth();
  const selectedLevelIndex = 2; // Default to B1 for demo
  const currentLevel = levelsData[selectedLevelIndex];

  // Mock data
  const userStats = {
    totalWordsLearned: 142,
    currentStreak: 12,
    averageScore: 4.2,
    wordsThisWeek: 28,
    quizzesCompleted: 15,
    averageAccuracy: 87,
    learningMinutes: 342,
    currentLevelProgress: 68,
    currentLevelWordsLearned: 51,
    currentLevelTotalWords: 75,
  };

  const weeklyActivity = [
    { day: 'Mo', active: true, minutes: 45 },
    { day: 'Di', active: true, minutes: 32 },
    { day: 'Mi', active: true, minutes: 60 },
    { day: 'Do', active: true, minutes: 28 },
    { day: 'Fr', active: true, minutes: 50 },
    { day: 'Sa', active: false, minutes: 0 },
    { day: 'So', active: false, minutes: 0 },
  ];

  const achievements = [
    { id: 1, name: 'Quiz Champion', icon: '🏆', unlocked: true, color: 'bg-yellow-50 border-yellow-200' },
    { id: 2, name: '7-Tage Streak', icon: '🔥', unlocked: true, color: 'bg-blue-50 border-blue-200' },
    { id: 3, name: '100 Wörter', icon: '📚', unlocked: true, color: 'bg-purple-50 border-purple-200' },
    { id: 4, name: 'B1 Meister', icon: '🌟', unlocked: true, color: 'bg-green-50 border-green-200' },
    { id: 5, name: 'Ziel erreicht', icon: '🎯', unlocked: false, color: 'bg-gray-100 border-gray-300' },
    { id: 6, name: 'C1 Experte', icon: '👑', unlocked: false, color: 'bg-gray-100 border-gray-300' },
  ];

  return (
    <div className="bg-gradient-to-b from-purple-50 to-blue-50 min-h-full pb-safe">
      <div className="bg-white border-b border-gray-200 p-6 text-center">
        <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-purple-400 bg-purple-100 flex items-center justify-center mx-auto mb-4">
          {user?.user_metadata?.avatar ? (
            <Image
              src={user.user_metadata.avatar}
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-4xl">👤</span>
          )}
        </div>
        <h2 className="text-2xl font-bold text-gray-900">
          {user?.user_metadata?.nickname || 'Benutzer'}
        </h2>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
            <div className="text-2xl font-bold text-blue-600">{userStats.totalWordsLearned}</div>
            <p className="text-xs text-gray-600 mt-2">Wörter gelernt</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
            <div className="text-2xl font-bold text-green-600">{userStats.currentStreak}</div>
            <p className="text-xs text-gray-600 mt-2">Tage Streak</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
            <div className="text-2xl font-bold text-purple-600">{userStats.averageScore.toFixed(1)}</div>
            <p className="text-xs text-gray-600 mt-2">Durch. Score</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span>🎯</span> Aktuelles Niveau
          </h3>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${currentLevel.color} flex items-center justify-center text-lg font-bold text-white`}>
                {currentLevel.level}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{currentLevel.title}</p>
                <p className="text-xs text-gray-600">{currentLevel.description}</p>
              </div>
            </div>
            <span className="text-2xl font-bold text-gray-900">{userStats.currentLevelProgress}%</span>
          </div>
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${currentLevel.color} rounded-full transition-all duration-500`}
              style={{ width: `${userStats.currentLevelProgress}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-600 mt-3">
            {userStats.currentLevelWordsLearned} von {userStats.currentLevelTotalWords} Wörter gelernt
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span>🏆</span> Errungenschaften
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`flex flex-col items-center p-3 rounded-xl border ${achievement.color} ${!achievement.unlocked ? 'opacity-50' : ''}`}
              >
                <span className={`text-2xl mb-2 ${!achievement.unlocked ? 'opacity-50' : ''}`}>
                  {achievement.icon}
                </span>
                <p className="text-xs font-medium text-gray-900 text-center">
                  {achievement.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span>📈</span> Lernaktivität
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Wörter diese Woche</span>
              <span className="text-sm font-bold text-blue-600">{userStats.wordsThisWeek}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Quiz abgeschlossen</span>
              <span className="text-sm font-bold text-green-600">{userStats.quizzesCompleted}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Durchschnittliche Genauigkeit</span>
              <span className="text-sm font-bold text-purple-600">{userStats.averageAccuracy}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Lernminuten</span>
              <span className="text-sm font-bold text-orange-600">{userStats.learningMinutes} min</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200 mb-4">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span>📅</span> Diese Woche
          </h3>
          <div className="grid grid-cols-7 gap-2">
            {weeklyActivity.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <p className="text-xs text-gray-600 mb-2">{item.day}</p>
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${item.active
                      ? 'bg-gradient-to-br from-green-400 to-green-500 text-white'
                      : 'bg-gray-100 text-gray-400'
                    }`}
                >
                  {item.active ? item.minutes : '-'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}