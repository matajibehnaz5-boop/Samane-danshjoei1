import React, { createContext, useContext, useState } from 'react';
import { ActiveModal, DashboardContextType, NotificationItem, ChatMessage, StudentProfile } from '../types';

const defaultProfile: StudentProfile = {
  name: '',
  studentId: '401123456',
  field: 'مهندسی کامپیوتر',
  term: 'ترم ۴ - نیمسال دوم',
  gpa: 18.45,
  creditsPassed: 68,
  creditsTotal: 140,
  institute: 'موسسه آموزشی نمونه',
  email: 'a.mohammadi@example.com',
  phone: '09123456789',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
};

const defaultNotifications: NotificationItem[] = [
  {
    id: '1',
    title: 'تغییر زمان کلاس ساختمان داده',
    message: 'کلاس ساختمان داده استاد رضایی به روز سه‌شنبه ساعت ۱۴ انتقال یافت.',
    time: '۱۰ دقیقه پیش',
    read: false,
    type: 'academic',
  },
  {
    id: '2',
    title: 'انتشار نمرات پایان‌ترم',
    message: 'نمره درس هوش مصنوعی در سامانه ثبت گردید.',
    time: '۱ ساعت پیش',
    read: false,
    type: 'exam',
  },
  {
    id: '3',
    title: 'تأیید درخواست گواهی اشتغال',
    message: 'گواهی اشتغال به تحصیل شما صادر شد.',
    time: 'دیروز',
    read: true,
    type: 'system',
  },
];

const defaultMessages: ChatMessage[] = [
  {
    id: '1',
    sender: 'دکتر علوی',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    text: 'سلام، زمان تحویل فاز دوم پروژه تا جمعه تمدید شد.',
    time: '11:30',
    isMe: false,
    role: 'استاد',
  },
  {
    id: '2',
    sender: 'آموزش دانشکده',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    text: 'لطفاً فرم ارزشیابی اساتید را تا انتهای هفته تکمیل کنید.',
    time: '09:15',
    isMe: false,
    role: 'آموزش',
  },
];

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>(defaultNotifications);
  const [messages, setMessages] = useState<ChatMessage[]>(defaultMessages);
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(defaultProfile);

  const updateStudentProfile = (updated: Partial<StudentProfile>) => {
    setStudentProfile((prev) => ({ ...prev, ...updated }));
  };
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [loginMethod, setLoginMethod] = useState<'SSO' | 'FORM' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [instituteName, setInstituteName] = useState<string>('موسسه آموزشی نمونه');
  const [isCompactFrame, setIsCompactFrame] = useState<boolean>(true);

  const notificationCount = notifications.filter((n) => !n.read).length;
  const chatCount = messages.filter((m) => !m.isMe).length;

  const closeModal = () => setActiveModal(null);

  const markNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const addChatMessage = (text: string) => {
    if (!text.trim()) return;
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: studentProfile.name,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      text,
      time: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
      role: 'دانشجو',
    };
    setMessages((prev) => [...prev, newMsg]);

    // Simulated reply
    setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'پشتیبانی آنلاین',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
        text: 'پیام شما دریافت شد. کارشناسان ما به زودی پاسخ خواهند داد.',
        time: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
        isMe: false,
        role: 'آموزش',
      };
      setMessages((prev) => [...prev, replyMsg]);
    }, 1200);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSsoLogin = (ssoName?: string) => {
    const nameToSet = ssoName?.trim() || studentProfile.name || 'رضا احمدی';
    setStudentProfile((prev) => ({
      ...prev,
      name: nameToSet,
    }));
    setIsLoggedIn(true);
    setLoginMethod('SSO');
    closeModal();
    showToast(`ورود با موفقیت از طریق SSO انجام شد (${nameToSet})`);
  };

  const handleFormLogin = (id: string, pass: string, nameInput?: string) => {
    if (id && pass) {
      let newName = studentProfile.name;
      if (nameInput && nameInput.trim()) {
        newName = nameInput.trim();
      } else if (id && isNaN(Number(id))) {
        newName = id.trim();
      } else if (!newName) {
        newName = 'رضا احمدی';
      }

      setStudentProfile((prev) => ({
        ...prev,
        name: newName,
        studentId: !isNaN(Number(id)) ? id.trim() : prev.studentId,
      }));
      setIsLoggedIn(true);
      setLoginMethod('FORM');
      closeModal();
      showToast(`ورود با موفقیت انجام شد (${newName})`);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginMethod(null);
    setStudentProfile((prev) => ({
      ...prev,
      name: '',
    }));
    showToast('از حساب کاربری خارج شدید');
  };

  return (
    <DashboardContext.Provider
      value={{
        activeModal,
        setActiveModal,
        closeModal,
        notificationCount,
        chatCount,
        notifications,
        markNotificationsRead,
        messages,
        addChatMessage,
        studentProfile,
        updateStudentProfile,
        isLoggedIn,
        loginMethod,
        handleSsoLogin,
        handleFormLogin,
        handleLogout,
        toastMessage,
        showToast,
        instituteName,
        setInstituteName,
        isCompactFrame,
        setIsCompactFrame,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};
