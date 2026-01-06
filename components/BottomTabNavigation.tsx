import React from 'react';
import { TabName } from '../types';

interface Tab {
  id: TabName;
  name: string;
  icon: string;
}

const tabs: Tab[] = [
  { id: 'info', name: 'Info', icon: 'ℹ️' },
  { id: 'home', name: 'Home', icon: '🏠' },
  { id: 'ich', name: 'Ich', icon: '👤' },
];

interface BottomTabNavigationProps {
  activeTab: TabName;
  onTabChange: (tab: TabName) => void;
}

export default function BottomTabNavigation({ 
  activeTab, 
  onTabChange 
}: BottomTabNavigationProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 pb-safe">
      <div className="flex max-w-mobile mx-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              flex-1 flex flex-col items-center justify-center py-3 px-2 min-h-[64px] min-w-0
              transition-all duration-200 ease-in-out active:scale-95 touch-manipulation
              ${
                activeTab === tab.id
                  ? 'text-blue-600'
                  : 'text-gray-400 hover:text-gray-600 active:bg-gray-50'
              }
            `}
          >
            <span className="text-xl sm:text-2xl mb-1 select-none">{tab.icon}</span>
            <span className="text-xs font-medium truncate select-none">{tab.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}