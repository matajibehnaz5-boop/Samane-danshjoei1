import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, X, CheckCircle2, Building2, Key, ArrowRight } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';

export const SsoLoginModal: React.FC = () => {
  const { activeModal, closeModal, handleSsoLogin, loginWithGoogle, studentProfile } = useDashboard();
  const [selectedIdP, setSelectedIdP] = useState('central');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  if (activeModal !== 'sso') return null;

  const handleStartSso = () => {
    setIsAuthenticating(true);
    setTimeout(() => {
      setIsAuthenticating(false);
      handleSsoLogin(studentProfile.name);
    }, 1200);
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
                <ShieldCheck className="w-5 h-5 text-white stroke-[2] icon-white-glow" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">درگاه ورود (SSO)</h2>
                <p className="text-xs text-[#BBC1D1]">سامانه احراز هویت متمرکز دانشگاهی</p>
              </div>
            </div>
            <button
              onClick={closeModal}
              className="p-2 rounded-full hover:bg-white/10 text-[#BBC1D1] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 text-white stroke-[2] icon-white-glow" />
            </button>
          </div>

          {/* IdP Selection */}
          <div className="mt-5 space-y-3">
            <p className="text-xs font-bold text-[#BBC1D1] uppercase tracking-wider">
              سرویس‌دهنده هویت یکپارچه را انتخاب کنید:
            </p>

            <label
              onClick={() => setSelectedIdP('central')}
              className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                selectedIdP === 'central'
                  ? 'bg-[#35D07F]/15 border-[#35D07F]/50 text-white'
                  : 'bg-[#232D42] border-white/[0.08] text-[#BBC1D1] hover:bg-[#232D42]/80'
              }`}
            >
              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5 text-white shrink-0 stroke-[2] icon-white-glow" />
                <div>
                  <h4 className="text-sm font-bold text-white">سامانه مرکزی دولت و علوم (پنجره واحد)</h4>
                  <p className="text-xs text-[#BBC1D1]">ورود بدون نیاز به رمز عبور مجدد</p>
                </div>
              </div>
              <input
                type="radio"
                name="idp"
                checked={selectedIdP === 'central'}
                onChange={() => setSelectedIdP('central')}
                className="w-4 h-4 accent-[#35D07F]"
              />
            </label>

            <label
              onClick={() => setSelectedIdP('university')}
              className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                selectedIdP === 'university'
                  ? 'bg-[#35D07F]/15 border-[#35D07F]/50 text-white'
                  : 'bg-[#232D42] border-white/[0.08] text-[#BBC1D1] hover:bg-[#232D42]/80'
              }`}
            >
              <div className="flex items-center gap-3">
                <Key className="w-5 h-5 text-white shrink-0 stroke-[2] icon-white-glow" />
                <div>
                  <h4 className="text-sm font-bold text-white">سرور CAS دانشکده فنی و مهندسی</h4>
                  <p className="text-xs text-[#BBC1D1]">احراز هویت توکن امنیتی CAS/OAuth2</p>
                </div>
              </div>
              <input
                type="radio"
                name="idp"
                checked={selectedIdP === 'university'}
                onChange={() => setSelectedIdP('university')}
                className="w-4 h-4 accent-[#35D07F]"
              />
            </label>
          </div>

          {/* Google Firebase Auth alternative */}
          <div className="mt-4 pt-4 border-t border-white/[0.08]">
            <button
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

          {/* User Account Profile Preview (Only if logged in / profile exists) */}
          {studentProfile.name ? (
            <div className="mt-5 p-4 bg-[#232D42] rounded-2xl border border-white/[0.08] text-xs space-y-1.5">
              <span className="text-[#BBC1D1] block">پروفایل شناسایی شده:</span>
              <div className="font-bold text-white text-sm">{studentProfile.name}</div>
              <div className="text-[#BBC1D1]">{studentProfile.field} | {studentProfile.institute}</div>
            </div>
          ) : null}

          {/* Login Action Button */}
          <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
            <button
              onClick={closeModal}
              className="px-5 py-2.5 bg-[#232D42] hover:bg-[#232D42]/80 text-[#BBC1D1] hover:text-white rounded-full text-sm font-medium transition-colors cursor-pointer"
            >
              انصراف
            </button>

            <button
              onClick={handleStartSso}
              disabled={isAuthenticating}
              className="flex-1 py-2.5 bg-[#35D07F] hover:bg-[#35D07F]/90 text-white rounded-full text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#35D07F]/20 hover:scale-[1.03]"
            >
              {isAuthenticating ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>در حال تایید هویت...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5 text-white stroke-[2] icon-white-glow" />
                  <span>تأیید و ورود یکپارچه SSO</span>
                  <ArrowRight className="w-4 h-4 text-white stroke-[2] icon-white-glow rotate-180" />
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

