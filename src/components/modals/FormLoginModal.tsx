import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserCheck, X, Eye, EyeOff, User, Mail, ShieldAlert } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';

export const FormLoginModal: React.FC = () => {
  const { activeModal, closeModal, loginWithEmailPass, registerWithEmailPass, loginWithGoogle } = useDashboard();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  if (activeModal !== 'form_login') return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim() || !password.trim()) {
      setErrorMsg('لطفاً ایمیل و رمز عبور را وارد نمایید.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        await loginWithEmailPass(email.trim(), password);
      } else {
        if (!fullName.trim()) {
          setErrorMsg('لطفاً نام و نام خانوادگی را وارد نمایید.');
          setLoading(false);
          return;
        }
        await registerWithEmailPass(email.trim(), password, fullName, studentId);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'خطایی رخ داد.');
    } finally {
      setLoading(false);
    }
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
                <h2 className="text-lg font-bold text-white">
                  {mode === 'login' ? 'ورود به سامانه (Firebase Auth)' : 'ثبت‌نام دانشجوی جدید'}
                </h2>
                <p className="text-xs text-[#BBC1D1]">
                  {mode === 'login' ? 'ورود با ایمیل و رمز عبور واقعی' : 'ایجاد حساب کاربری جدید با ذخیره در Firestore'}
                </p>
              </div>
            </div>
            <button
              onClick={closeModal}
              className="p-2 rounded-full hover:bg-white/10 text-[#BBC1D1] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 text-white stroke-[2] icon-white-glow" />
            </button>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="grid grid-cols-2 gap-2 mt-4 p-1 bg-[#232D42] rounded-2xl border border-white/[0.08]">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg('');
              }}
              className={`py-2 text-xs font-bold rounded-xl transition-all ${
                mode === 'login'
                  ? 'bg-[#5EA8FF] text-white shadow-md'
                  : 'text-[#BBC1D1] hover:text-white'
              }`}
            >
              ورود به حساب
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMsg('');
              }}
              className={`py-2 text-xs font-bold rounded-xl transition-all ${
                mode === 'signup'
                  ? 'bg-[#5EA8FF] text-white shadow-md'
                  : 'text-[#BBC1D1] hover:text-white'
              }`}
            >
              ثبت‌نام جدید
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            {mode === 'signup' && (
              <>
                {/* Full Name */}
                <div>
                  <label className="text-xs font-semibold text-[#BBC1D1] block mb-1.5">
                    نام و نام خانوادگی:
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="نام کامل خود را وارد کنید"
                      className="w-full bg-[#232D42] border border-white/[0.08] rounded-2xl px-4 py-3 pl-10 text-sm text-white placeholder-[#BBC1D1]/50 focus:outline-none focus:border-[#5EA8FF] transition-colors"
                    />
                    <User className="w-5 h-5 text-white absolute left-3 top-3.5 stroke-[2] icon-white-glow" />
                  </div>
                </div>

                {/* Student ID */}
                <div>
                  <label className="text-xs font-semibold text-[#BBC1D1] block mb-1.5">
                    شماره دانشجویی / کد ملی:
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="شماره دانشجویی"
                      className="w-full bg-[#232D42] border border-white/[0.08] rounded-2xl px-4 py-3 pl-10 text-sm text-white placeholder-[#BBC1D1]/50 focus:outline-none focus:border-[#5EA8FF] dir-ltr text-right transition-colors"
                    />
                    <User className="w-5 h-5 text-white absolute left-3 top-3.5 stroke-[2] icon-white-glow" />
                  </div>
                </div>
              </>
            )}

            {/* Email Field */}
            <div>
              <label className="text-xs font-semibold text-[#BBC1D1] block mb-1.5">
                ایمیل کاربری:
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full bg-[#232D42] border border-white/[0.08] rounded-2xl px-4 py-3 pl-10 text-sm text-white placeholder-[#BBC1D1]/50 focus:outline-none focus:border-[#5EA8FF] dir-ltr text-left transition-colors"
                />
                <Mail className="w-5 h-5 text-white absolute left-3 top-3.5 stroke-[2] icon-white-glow" />
              </div>
              {mode === 'login' && (
                <p className="text-[11px] text-[#BBC1D1]/70 mt-1">
                  راهنما: برای ورود به عنوان ادمین، ایمیل مدیر <code className="text-[#5EA8FF] dir-ltr inline-block">matajibehnaz5@gmail.com</code> است.
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className="text-xs font-semibold text-[#BBC1D1] block mb-1.5">
                رمز عبور:
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="رمز عبور (حداقل ۶ کاراکتر)"
                  className="w-full bg-[#232D42] border border-white/[0.08] rounded-2xl px-4 py-3 pl-10 text-sm text-white placeholder-[#BBC1D1]/50 focus:outline-none focus:border-[#5EA8FF] dir-ltr text-left transition-colors"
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
              <div className="flex items-center gap-2 text-xs font-semibold text-red-400 bg-red-950/40 p-3 rounded-2xl border border-red-800/50">
                <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Google Auth Option */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  closeModal();
                  loginWithGoogle();
                }}
                className="w-full py-2.5 px-4 bg-[#232D42] hover:bg-[#232D42]/80 border border-white/[0.1] rounded-2xl flex items-center justify-center gap-2.5 text-xs text-white font-bold transition-all cursor-pointer"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                <span>ورود مستقیم با حساب گوگل</span>
              </button>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={closeModal}
                disabled={loading}
                className="px-5 py-2.5 bg-[#232D42] hover:bg-[#232D42]/80 text-[#BBC1D1] hover:text-white rounded-full text-sm font-medium transition-colors cursor-pointer disabled:opacity-50"
              >
                انصراف
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2.5 bg-[#5EA8FF] hover:bg-[#5EA8FF]/90 text-white rounded-full text-sm font-bold transition-all shadow-lg shadow-[#5EA8FF]/20 hover:scale-[1.03] cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading && (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                )}
                <span>{mode === 'login' ? 'ورود به حساب کاربری' : 'ثبت‌نام و ورود'}</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

