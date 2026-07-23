import React, { useState, useEffect } from 'react';
import { Settings, Bell, Sparkles, GraduationCap, LayoutDashboard, TrendingUp, Calendar, Clock, User } from 'lucide-react';
import { motion } from 'motion/react';
import { useDashboard } from '../context/DashboardContext';

export const MainDashboardCard: React.FC = () => {
  const { 
    instituteName, 
    notificationCount, 
    setActiveModal,
    isLoggedIn,
    studentProfile
  } = useDashboard();

  // Dynamic real-time date and live clock updating every second
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format today's Persian (Jalali) Date with Weekday
  const getPersianDateString = (date: Date) => {
    try {
      return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(date);
    } catch {
      return date.toLocaleDateString('fa-IR');
    }
  };

  // Format live time HH:mm:ss
  const getLiveTimeString = (date: Date) => {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  };

  // Get current Jalali Year for semester display
  const getJalaliYear = (date: Date) => {
    try {
      const parts = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric' }).formatToParts(date);
      const y = parts.find((p) => p.type === 'year')?.value;
      if (y) return y;
    } catch {
      // Fallback
    }
    return '1405';
  };

  const currentJalaliYear = getJalaliYear(now);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      style={{ marginBottom: '64px' }}
      className="w-full min-h-[155px] bg-[#1C2436] border border-white/[0.08] rounded-[30px] p-5 sm:p-6 shadow-[0_12px_30px_rgba(0,0,0,0.28)] backdrop-blur-[18px] flex flex-col justify-between relative overflow-hidden text-white liquid-glass-hover shrink-0 gap-4 mb-16"
    >
      {/* Subtle radial blue gradient glow behind card */}
      <div className="absolute -top-12 -left-12 w-56 h-56 bg-[#5EA8FF]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -right-12 w-56 h-56 bg-[#35D07F]/10 rounded-full blur-3xl pointer-events-none" />

      {/* TOP ROW: RIGHT SIDE (At least 60% width) vs LEFT SIDE (Action Buttons) */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10 w-full">
        
        {/* RIGHT SECTION (60%+ Width): Institution Logo 72x72 + Institution Name (30px Bold White) + System Name (18px) + Subtitle (14px) */}
        <div className="flex items-center gap-4 w-full sm:w-[65%] shrink-0">
          {/* Logo Container 72x72 */}
          <div className="w-[60px] h-[60px] sm:w-[72px] sm:h-[72px] rounded-2xl bg-[#232D42] border border-white/[0.08] flex items-center justify-center shrink-0 shadow-md">
            <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10 text-white stroke-[2] icon-white-glow" />
          </div>

          {/* Typography Stack */}
          <div className="flex flex-col text-right min-w-0 leading-tight">
            {/* Institution Name: 30px Bold White (Visually dominant, no truncation) */}
            <h1 className="text-[20px] sm:text-[26px] md:text-[30px] font-bold text-white tracking-tight leading-snug">
              🏛️ {instituteName}
            </h1>
            
            {/* System Name: 18px SemiBold */}
            <h2 className="text-[14px] sm:text-[16px] md:text-[18px] font-semibold text-white/90 leading-tight mt-1">
              سامانه مدیریت دانشجویی
            </h2>

            {/* Subtitle: 14px #BBC1D1 */}
            <p className="text-[12px] sm:text-[13px] md:text-[14px] text-[#BBC1D1] font-normal leading-tight mt-0.5">
              سامانه جامع مدیریت دانشجویان
            </p>
          </div>
        </div>

        {/* LEFT SECTION: Rounded Glass Action Buttons (Notifications, Dashboard, Statistics, Settings, User Profile) */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0 self-end sm:self-center">
          
          {/* Profile Item (User icon + Dynamic Name from state) */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setActiveModal('profile')}
            aria-label={isLoggedIn && studentProfile.name ? studentProfile.name : 'پروفایل / مهمان'}
            title={isLoggedIn && studentProfile.name ? studentProfile.name : 'پروفایل / مهمان'}
            className="relative h-10 px-3 rounded-2xl bg-[#232D42] border border-white/[0.08] transition-all duration-200 cursor-pointer shadow-sm flex items-center gap-2 hover:bg-[#232D42]/80 text-white shrink-0"
          >
            <User className="w-5 h-5 text-indigo-400 stroke-[2] icon-white-glow shrink-0" />
            {isLoggedIn && studentProfile.name ? (
              <span className="text-xs font-bold text-slate-100 max-w-[110px] sm:max-w-[140px] truncate">
                {studentProfile.name}
              </span>
            ) : (
              <span className="text-xs font-medium text-[#BBC1D1]">
                مهمان
              </span>
            )}
          </motion.button>

          {/* 1. Notifications 🔔 */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveModal('notifications')}
            aria-label="اطلاعیه‌ها"
            title="اطلاعیه‌ها"
            className="relative w-10 h-10 rounded-2xl bg-[#232D42] border border-white/[0.08] transition-all duration-200 cursor-pointer shadow-sm flex items-center justify-center hover:bg-[#232D42]/80"
          >
            <Bell className="w-5 h-5 text-white stroke-[2] icon-white-glow" />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-[#1C2436] shadow-md animate-pulse">
                {notificationCount}
              </span>
            )}
          </motion.button>

          {/* 2. Dashboard 🎛️ */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveModal('analytics')}
            aria-label="داشبورد"
            title="داشبورد"
            className="relative w-10 h-10 rounded-2xl bg-[#232D42] border border-white/[0.08] transition-all duration-200 cursor-pointer shadow-sm flex items-center justify-center hover:bg-[#232D42]/80"
          >
            <LayoutDashboard className="w-5 h-5 text-white stroke-[2] icon-white-glow" />
          </motion.button>

          {/* 3. Statistics 📈 */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveModal('analytics')}
            aria-label="آمار و گزارش‌ها"
            title="آمار تحصیلی"
            className="relative w-10 h-10 rounded-2xl bg-[#232D42] border border-white/[0.08] transition-all duration-200 cursor-pointer shadow-sm flex items-center justify-center hover:bg-[#232D42]/80"
          >
            <TrendingUp className="w-5 h-5 text-white stroke-[2] icon-white-glow" />
          </motion.button>

          {/* 4. Settings ⚙️ */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveModal('settings')}
            aria-label="تنظیمات"
            title="تنظیمات"
            className="relative w-10 h-10 rounded-2xl bg-[#232D42] border border-white/[0.08] transition-all duration-200 cursor-pointer shadow-sm flex items-center justify-center hover:bg-[#232D42]/80"
          >
            <Settings className="w-5 h-5 text-white stroke-[2] icon-white-glow" />
          </motion.button>

          {/* 5. AI Assistant ✨ */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveModal('sparkles')}
            aria-label="دستیار هوشمند AI"
            title="دستیار هوشمند AI"
            className="relative w-10 h-10 rounded-2xl bg-[#232D42] border border-white/[0.08] transition-all duration-200 cursor-pointer shadow-sm flex items-center justify-center hover:bg-[#232D42]/80 group"
          >
            <Sparkles className="w-5 h-5 text-white stroke-[2] icon-white-glow" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#35D07F] rounded-full animate-ping" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#35D07F] rounded-full" />
          </motion.button>

        </div>
      </div>

      {/* BOTTOM INFO CHIPS: Dynamic Real-Time Date, Live Clock, System Status, Semester, Version */}
      <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 relative z-10 text-xs">
        
        {/* Chip 1: 🟢 وضعیت سامانه: آنلاین */}
        <div className="flex items-center gap-1.5 bg-[#232D42]/70 px-3 py-1.5 rounded-2xl border border-white/[0.06]">
          <span className="w-2 h-2 rounded-full bg-[#35D07F] animate-pulse shrink-0" />
          <span className="text-[13px] text-[#BBC1D1]">وضعیت:</span>
          <span className="text-[14px] font-bold text-white">آنلاین</span>
        </div>

        {/* Chip 2: 📅 امروز: Persian Jalali Date */}
        <div className="flex items-center gap-1.5 bg-[#232D42]/70 px-3 py-1.5 rounded-2xl border border-white/[0.06]">
          <Calendar className="w-4 h-4 text-white stroke-[2] icon-white-glow shrink-0" />
          <span className="text-[13px] text-[#BBC1D1]">امروز:</span>
          <span className="text-[13px] sm:text-[14px] font-bold text-white">
            {getPersianDateString(now)}
          </span>
        </div>

        {/* Chip 3: 🕒 ساعت زنده: HH:mm:ss */}
        <div className="flex items-center gap-1.5 bg-[#232D42]/70 px-3 py-1.5 rounded-2xl border border-white/[0.06]">
          <Clock className="w-4 h-4 text-white stroke-[2] icon-white-glow shrink-0 animate-pulse" />
          <span className="text-[13px] text-[#BBC1D1]">ساعت:</span>
          <span className="text-[14px] font-mono font-bold text-white dir-ltr">
            {getLiveTimeString(now)}
          </span>
        </div>

        {/* Chip 4: 🔵 نیمسال: Jalali Year */}
        <div className="flex items-center gap-1.5 bg-[#232D42]/70 px-3 py-1.5 rounded-2xl border border-white/[0.06]">
          <span className="w-2 h-2 rounded-full bg-[#5EA8FF] shrink-0" />
          <span className="text-[13px] text-[#BBC1D1]">نیمسال:</span>
          <span className="text-[14px] font-bold text-white dir-ltr">{currentJalaliYear}</span>
        </div>

        {/* Chip 5: 🟣 نسخه: v2.0 */}
        <div className="flex items-center gap-1.5 bg-[#232D42]/70 px-3 py-1.5 rounded-2xl border border-white/[0.06]">
          <span className="w-2 h-2 rounded-full bg-purple-400 shrink-0" />
          <span className="text-[13px] text-[#BBC1D1]">نسخه:</span>
          <span className="text-[14px] font-mono font-bold text-white dir-ltr">v2.0</span>
        </div>

      </div>
    </motion.div>
  );
};





