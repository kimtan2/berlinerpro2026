import React, { useState } from 'react';
import BottomTabNavigation from '../components/BottomTabNavigation';
import ProfileCompletionModal from '../components/ProfileCompletionModal';
import { useAuth } from '../contexts/AuthContext';
import { TabName, ProfileData } from '../types';
import HomeTab from '../components/HomeTab';
import IchTab from '../components/IchTab';
import InfoTab from '../components/InfoTab';
import Header from '../components/Header';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabName>('home');
  const { needsProfileCompletion, completeProfile } = useAuth();
  
  const handleTabChange = (tab: TabName) => {
    setActiveTab(tab);
  };

  const handleCompleteProfile = async (profileData: ProfileData) => {
    const { error } = await completeProfile(profileData);
    if (error) {
      throw error;
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'ich':
        return <IchTab />;
      case 'info':
        return <InfoTab />;
      case 'home':
      default:
        return <HomeTab />;
    }
  };

  return (
    <>
      <Header />
      <div className="flex flex-col min-h-screen pt-16">
        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {renderTabContent()}
        </div>

        {/* Bottom Navigation */}
        <BottomTabNavigation 
          activeTab={activeTab} 
          onTabChange={handleTabChange} 
        />
      </div>

      {/* Profile Completion Modal */}
      <ProfileCompletionModal
        isOpen={needsProfileCompletion}
        onComplete={handleCompleteProfile}
      />
    </>
  );
}