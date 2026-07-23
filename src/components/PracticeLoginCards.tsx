import React from 'react';
import { ShieldCheck, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { useDashboard } from '../context/DashboardContext';

export const PracticeLoginCards: React.FC = () => {
  const { setActiveModal } = useDashboard();

  return (
    <div 
      style={{ marginTop: '64px' }}
      className="grid grid-cols-2 gap-[20px] w-full max-w-xl mx-auto justify-center items-center mt-16"
    >
      
      {/* RIGHT CARD in RTL: SSO Login */}
      <motion.button
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setActiveModal('sso')}
        className="group relative w-full rounded-[30px] p-5 sm:p-6 min-h-[170px] sm:min-h-[190px] flex flex-col items-center justify-center gap-3 text-center cursor-pointer overflow-hidden liquid-glass-card liquid-glass-hover"
      >
        {/* Subtle ambient radial gradient behind glass */}
        <div className="absolute -top-8 -right-8 w-32 h-32 bg-[#35D07F]/15 rounded-full blur-2xl pointer-events-none" />

        {/* Hover accent highlight */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#35D07F]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250 pointer-events-none" />

        {/* Icon container with PURE WHITE icon */}
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#232D42] border border-white/[0.08] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-250 relative z-10">
          <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 text-white stroke-[2] icon-white-glow" />
        </div>

        {/* Title & Subtitle */}
        <div className="flex flex-col items-center gap-1 relative z-10">
          <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#35D07F] transition-colors leading-tight">
            ورود (SSO)
          </h3>
          <span className="text-[11px] sm:text-xs text-[#BBC1D1] font-medium leading-tight">
            احراز هویت یکپارچه
          </span>
        </div>

        {/* Rounded Pill Badge with Primary Accent #35D07F */}
        <div className="mt-0.5 px-3 py-1 bg-[#35D07F]/15 text-[#35D07F] rounded-full text-[11px] sm:text-xs font-semibold border border-[#35D07F]/30 flex items-center gap-1.5 relative z-10">
          <span className="w-1.5 h-1.5 rounded-full bg-[#35D07F] animate-pulse" />
          سامانه SSO
        </div>
      </motion.button>

      {/* LEFT CARD in RTL: Form Login */}
      <motion.button
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setActiveModal('form_login')}
        className="group relative w-full rounded-[30px] p-5 sm:p-6 min-h-[170px] sm:min-h-[190px] flex flex-col items-center justify-center gap-3 text-center cursor-pointer overflow-hidden liquid-glass-card liquid-glass-hover"
      >
        {/* Subtle ambient radial gradient behind glass */}
        <div className="absolute -top-8 -right-8 w-32 h-32 bg-[#5EA8FF]/15 rounded-full blur-2xl pointer-events-none" />

        {/* Hover accent highlight */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#5EA8FF]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250 pointer-events-none" />

        {/* Icon container with PURE WHITE icon */}
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#232D42] border border-white/[0.08] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-250 relative z-10">
          <UserCheck className="w-6 h-6 sm:w-7 sm:h-7 text-white stroke-[2] icon-white-glow" />
        </div>

        {/* Title & Subtitle */}
        <div className="flex flex-col items-center gap-1 relative z-10">
          <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#5EA8FF] transition-colors leading-tight">
            ورود (فرم)
          </h3>
          <span className="text-[11px] sm:text-xs text-[#BBC1D1] font-medium leading-tight">
            ورود با شناسه و رمز
          </span>
        </div>

        {/* Rounded Pill Badge with Secondary Accent #5EA8FF */}
        <div className="mt-0.5 px-3 py-1 bg-[#5EA8FF]/15 text-[#5EA8FF] rounded-full text-[11px] sm:text-xs font-semibold border border-[#5EA8FF]/30 flex items-center gap-1.5 relative z-10">
          <span className="w-1.5 h-1.5 rounded-full bg-[#5EA8FF]" />
          فرم شناسه و رمز
        </div>
      </motion.button>

    </div>
  );
};


