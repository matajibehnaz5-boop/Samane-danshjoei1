import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserCheck, X, Eye, EyeOff, User } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';

export const FormLoginModal: React.FC = () => {
  const { activeModal, closeModal, handleFormLogin, studentProfile } = useDashboard();
  const [fullName, setFullName] = useState(studentProfile.name || 'رضا احمدی');
  const [studentId, setStudentId] = useState(studentProfile.studentId || '401123456');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (activeModal !== 'form_login') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId.trim() || !password.trim()) {
      setErrorMsg('لطفاً شماره دانشجویی و رمز عبور را وارد نمایید.');
      return;
    }
    setErrorMsg('');
    handleFormLogin(studentId, password, fullName);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#0F172A]/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="w-full max-w-lg bg-[#1C2436] border border-white/[0.08] rounded-t-[30px] sm:rounded-[30px] p-6 shadow-2xl text-white max-h-[85vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#232D42] rounded-2xl border border-white/[0.08] flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5 text-white stroke-[2] icon-white-glow" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">ورود به پنل</h2>
                <p className="text-xs text-[#BBC1D1]">ورود با شماره دانشجویی و رمز عبور</p>
              </div>
            </div>
            <button
              onClick={closeModal}
              className="p-2 rounded-full hover:bg-white/10 text-[#BBC1D1] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 text-white stroke-[2] icon-white-glow" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            
            {/* Field 1: Full Name */}
            <div>
              <label className="text-xs font-semibold text-[#BBC1D1] block mb-1.5">
                نام و نام خانوادگی:
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="مثال: رضا احمدی"
                  className="w-full bg-[#232D42] border border-white/[0.08] rounded-2xl px-4 py-3 pl-10 text-sm text-white placeholder-[#BBC1D1]/50 focus:outline-none focus:border-[#5EA8FF] transition-colors"
                />
                <User className="w-5 h-5 text-white absolute left-3 top-3.5 stroke-[2] icon-white-glow" />
              </div>
            </div>

            {/* Field 2: Student ID */}
            <div>
              <label className="text-xs font-semibold text-[#BBC1D1] block mb-1.5">
                شماره دانشجویی / کد ملی:
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="مثال: 401123456"
                  className="w-full bg-[#232D42] border border-white/[0.08] rounded-2xl px-4 py-3 pl-10 text-sm text-white placeholder-[#BBC1D1]/50 focus:outline-none focus:border-[#5EA8FF] dir-ltr text-right transition-colors"
                />
                <User className="w-5 h-5 text-white absolute left-3 top-3.5 stroke-[2] icon-white-glow" />
              </div>
            </div>

            {/* Field 2: Password */}
            <div>
              <label className="text-xs font-semibold text-[#BBC1D1] block mb-1.5">
                رمز عبور سامانه:
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="رمز عبور خود را وارد کنید"
                  className="w-full bg-[#232D42] border border-white/[0.08] rounded-2xl px-4 py-3 pl-10 text-sm text-white placeholder-[#BBC1D1]/50 focus:outline-none focus:border-[#5EA8FF] dir-ltr text-right transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-3.5 text-white hover:text-white/80 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5 text-white stroke-[2] icon-white-glow" />
                  ) : (
                    <Eye className="w-5 h-5 text-white stroke-[2] icon-white-glow" />
                  )}
                </button>
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs font-semibold text-red-400 bg-red-950/40 p-2.5 rounded-2xl border border-red-800/50">
                {errorMsg}
              </p>
            )}

            {/* Actions */}
            <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={closeModal}
                className="px-5 py-2.5 bg-[#232D42] hover:bg-[#232D42]/80 text-[#BBC1D1] hover:text-white rounded-full text-sm font-medium transition-colors cursor-pointer"
              >
                انصراف
              </button>

              <button
                type="submit"
                className="flex-1 py-2.5 bg-[#5EA8FF] hover:bg-[#5EA8FF]/90 text-white rounded-full text-sm font-bold transition-all shadow-lg shadow-[#5EA8FF]/20 hover:scale-[1.03] cursor-pointer"
              >
                ورود به سامانه دانشجویی
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

