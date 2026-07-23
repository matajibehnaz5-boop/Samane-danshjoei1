import React from 'react';
import { DashboardProvider, useDashboard } from './context/DashboardContext';
import { MainDashboardCard } from './components/MainDashboardCard';
import { PracticeLoginCards } from './components/PracticeLoginCards';
import { Footer } from './components/Footer';
import { SparklesModal } from './components/modals/SparklesModal';
import { SettingsModal } from './components/modals/SettingsModal';
import { AnalyticsModal } from './components/modals/AnalyticsModal';
import { NotificationsModal } from './components/modals/NotificationsModal';
import { ChatModal } from './components/modals/ChatModal';
import { SsoLoginModal } from './components/modals/SsoLoginModal';
import { FormLoginModal } from './components/modals/FormLoginModal';
import { TopMenuModal } from './components/modals/TopMenuModal';
import { CloseConfirmModal } from './components/modals/CloseConfirmModal';
import { ProfileModal } from './components/modals/ProfileModal';
import { Toast } from './components/modals/Toast';

const DashboardContent: React.FC = () => {
  const { isCompactFrame } = useDashboard();

  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex flex-col justify-between font-['Vazirmatn',sans-serif] selection:bg-[#5EA8FF] selection:text-white relative overflow-hidden">
      
      {/* Background ambient radial blue gradients */}
      <div className="fixed top-12 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#5EA8FF]/08 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="fixed bottom-20 left-1/3 w-[400px] h-[400px] bg-[#35D07F]/06 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Main Layout Container */}
      <div className={`w-full transition-all duration-300 flex flex-col min-h-screen relative z-10 ${
        isCompactFrame 
          ? 'max-w-md mx-auto border-x border-white/[0.08] shadow-2xl bg-[#0F172A]' 
          : 'max-w-2xl mx-auto bg-[#0F172A]'
      }`}>

        {/* Main Body with top padding for clean spacing */}
        <main className="flex-1 p-6 pt-8 sm:pt-10 flex flex-col justify-start">
          {/* Main Dashboard Card (Top-most Element) */}
          <MainDashboardCard />

          {/* Practice Login Cards (Horizontal row, SSO on Right, Student Login on Left) */}
          <PracticeLoginCards />

          {/* Bottom Footer Text */}
          <Footer />
        </main>
      </div>

      {/* Interactive Modals & Drawers */}
      <SparklesModal />
      <SettingsModal />
      <AnalyticsModal />
      <NotificationsModal />
      <ChatModal />
      <SsoLoginModal />
      <FormLoginModal />
      <TopMenuModal />
      <CloseConfirmModal />
      <ProfileModal />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}
