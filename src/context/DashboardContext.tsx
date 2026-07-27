import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { ActiveModal, DashboardContextType, NotificationItem, ChatMessage, StudentProfile } from '../types';
import { 
  auth, 
  googleProvider, 
  db, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  doc, 
  setDoc, 
  getDoc, 
  onSnapshot, 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  serverTimestamp,
  FirebaseUser 
} from '../firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreErrors';
import { translations, Language } from '../lib/translations';

const defaultProfile: StudentProfile = {
  name: '',
  studentId: '',
  field: 'مهندسی کامپیوتر',
  term: 'ترم ۵ - نیمسال اول ۱۴۰۵-۱۴۰۶',
  gpa: 18.45,
  creditsPassed: 82,
  creditsTotal: 140,
  institute: 'موسسه آموزشی نمونه',
  email: '',
  phone: '',
  avatar: '',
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

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [loginMethod, setLoginMethod] = useState<'SSO' | 'FORM' | 'GOOGLE' | 'EMAIL' | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [instituteName, setInstituteName] = useState<string>('موسسه آموزشی نمونه');
  const [isCompactFrame, setIsCompactFrame] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState<'login' | 'dashboard'>('login');

  // Language management state
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('app_language');
      return (saved === 'en' || saved === 'fa') ? saved : 'fa';
    } catch {
      return 'fa';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('app_language', language);
    } catch (e) {
      console.warn('LocalStorage not available:', e);
    }
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'fa' ? 'en' : 'fa'));
  };

  const t = (key: string, params?: Record<string, string | number>) => {
    const langDict = translations[language] || translations.fa;
    let text = (langDict as any)[key] || (translations.fa as any)[key] || key;
    if (params) {
      Object.entries(params).forEach(([paramKey, val]) => {
        text = text.replace(`{${paramKey}}`, String(val));
      });
    }
    return text;
  };

  // Subscribe to Firebase Auth changes
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        setIsLoggedIn(true);
        setCurrentPage('dashboard');
        if (!loginMethod) setLoginMethod('GOOGLE');

        const userEmail = firebaseUser.email?.toLowerCase() || '';
        const isAdmin = userEmail === 'matajibehnaz5@gmail.com';
        const assignedRole = isAdmin ? 'admin' : 'student';

        // Check or create Firestore document for this user
        const userRef = doc(db, 'users', firebaseUser.uid);
        try {
          const snap = await getDoc(userRef);
          if (snap.exists()) {
            const data = snap.data();
            setStudentProfile((prev) => ({
              ...prev,
              name: data.name || firebaseUser.displayName || prev.name || (isAdmin ? 'مدیر سیستم (ادمین)' : 'دانشجو'),
              email: data.email || firebaseUser.email || prev.email,
              avatar: data.avatar || firebaseUser.photoURL || prev.avatar,
              studentId: data.studentId || prev.studentId,
              field: data.field || prev.field,
              term: data.term || prev.term,
              role: assignedRole,
            }));
            // Ensure role is updated in firestore if not set
            if (!data.role) {
              await setDoc(userRef, { role: assignedRole }, { merge: true });
            }
          } else {
            // Create user profile document in Firestore
            const newProf: StudentProfile = {
              ...defaultProfile,
              name: firebaseUser.displayName || (isAdmin ? 'مدیر سیستم (ادمین)' : 'دانشجوی جدید'),
              email: firebaseUser.email || '',
              avatar: firebaseUser.photoURL || defaultProfile.avatar,
              role: assignedRole,
            };
            await setDoc(userRef, newProf);
            setStudentProfile(newProf);
          }
        } catch (err) {
          console.error('Firestore user profile fetch error:', err);
        }

        // Setup real-time listener for user profile document
        const unsubProfile = onSnapshot(
          userRef, 
          (docSnap) => {
            if (docSnap.exists()) {
              const data = docSnap.data() as StudentProfile;
              setStudentProfile((prev) => ({ 
                ...prev, 
                ...data,
                role: assignedRole
              }));
            }
          },
          (error) => {
            handleFirestoreError(error, OperationType.GET, `users/${firebaseUser.uid}`);
          }
        );

        setIsAuthLoading(false);
        return () => unsubProfile();
      } else {
        setIsLoggedIn(false);
        setLoginMethod(null);
        setIsAuthLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  // Real-time chat messages from Firestore
  useEffect(() => {
    try {
      const chatRef = collection(db, 'chatMessages');
      const q = query(chatRef, orderBy('createdAt', 'asc'));
      const unsubChat = onSnapshot(
        q, 
        (snapshot) => {
          if (!snapshot.empty) {
            const loadedMsgs: ChatMessage[] = snapshot.docs.map((docSnap) => {
              const data = docSnap.data();
              return {
                id: docSnap.id,
                sender: data.sender || 'ناشناس',
                avatar: data.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
                text: data.text || '',
                time: data.time || '',
                isMe: auth.currentUser ? data.userId === auth.currentUser.uid : data.isMe,
                role: data.role || 'دانشجو',
              };
            });
            setMessages(loadedMsgs);
          }
        }, 
        (err) => {
          handleFirestoreError(err, OperationType.LIST, 'chatMessages');
        }
      );

      return () => unsubChat();
    } catch (e) {
      console.warn('Firestore chat listener setup:', e);
    }
  }, []);

  const updateStudentProfile = useCallback(async (updated: Partial<StudentProfile>) => {
    setStudentProfile((prev) => {
      const next = { ...prev, ...updated };
      if (auth.currentUser) {
        setDoc(doc(db, 'users', auth.currentUser.uid), next, { merge: true }).catch(console.error);
      }
      return next;
    });
  }, []);

  const notificationCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications]);
  const chatCount = useMemo(() => messages.filter((m) => !m.isMe).length, [messages]);

  const closeModal = useCallback(() => setActiveModal(null), []);

  const markNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const addChatMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;
    const timeStr = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
    const currentUid = auth.currentUser ? auth.currentUser.uid : 'guest';

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: studentProfile.name || 'دانشجو',
      avatar: studentProfile.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      text,
      time: timeStr,
      isMe: true,
      role: 'دانشجو',
    };

    setMessages((prev) => [...prev, newMsg]);

    // Store in Firestore
    try {
      await addDoc(collection(db, 'chatMessages'), {
        sender: studentProfile.name || 'دانشجو',
        avatar: studentProfile.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
        text,
        time: timeStr,
        userId: currentUid,
        role: 'دانشجو',
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      console.warn('Add chat to firestore error:', err);
    }

    // Auto support reply
    setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'پشتیبانی آنلاین',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
        text: 'پیام شما دریافت و در پایگاه داده داده ذخیره شد. کارشناسان ما به زودی پاسخ خواهند داد.',
        time: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
        isMe: false,
        role: 'آموزش',
      };
      setMessages((prev) => [...prev, replyMsg]);
    }, 1200);
  }, [studentProfile.name, studentProfile.avatar]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  const loginWithEmailPass = useCallback(async (email: string, pass: string) => {
    try {
      const res = await signInWithEmailAndPassword(auth, email, pass);
      const user = res.user;
      const isAdmin = user.email?.toLowerCase() === 'matajibehnaz5@gmail.com';
      setLoginMethod('EMAIL');
      setIsLoggedIn(true);
      setCurrentPage('dashboard');
      closeModal();
      showToast(isAdmin ? 'ورود با حساب مدیر سیستم (ادمین) انجام شد' : `ورود با ایمیل ${user.email} انجام شد`);
    } catch (err: any) {
      console.error('Email sign in error:', err);
      let errMsg = 'خطا در ورود به حساب کاربری';
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        errMsg = 'ایمیل یا رمز عبور اشتباه است.';
      } else if (err.code === 'auth/invalid-email') {
        errMsg = 'فرمت ایمیل نامعتبر است.';
      }
      throw new Error(errMsg);
    }
  }, [closeModal, showToast]);

  const registerWithEmailPass = useCallback(async (email: string, pass: string, name: string, studentId?: string) => {
    try {
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      const user = res.user;
      const isAdmin = user.email?.toLowerCase() === 'matajibehnaz5@gmail.com';
      const assignedRole = isAdmin ? 'admin' : 'student';

      const userProf: StudentProfile = {
        ...defaultProfile,
        name: name.trim() || (isAdmin ? 'مدیر سیستم' : 'دانشجوی جدید'),
        email: user.email || email,
        studentId: studentId?.trim() || '',
        role: assignedRole,
      };

      await setDoc(doc(db, 'users', user.uid), userProf);
      setStudentProfile(userProf);
      setLoginMethod('EMAIL');
      setIsLoggedIn(true);
      setCurrentPage('dashboard');
      closeModal();
      showToast(`حساب جدید با موفقیت ایجاد شد (${userProf.name})`);
    } catch (err: any) {
      console.error('Email registration error:', err);
      let errMsg = 'خطا در ثبت‌نام حساب جدید';
      if (err.code === 'auth/email-already-in-use') {
        errMsg = 'این ایمیل قبلاً در سیستم ثبت شده است. لطفاً وارد شوید.';
      } else if (err.code === 'auth/weak-password') {
        errMsg = 'رمز عبور باید حداقل ۶ کاراکتر باشد.';
      } else if (err.code === 'auth/invalid-email') {
        errMsg = 'فرمت ایمیل وارد شده معتبر نیست.';
      }
      throw new Error(errMsg);
    }
  }, [closeModal, showToast]);

  const loginWithGoogle = useCallback(async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const isAdmin = user.email?.toLowerCase() === 'matajibehnaz5@gmail.com';
      const nameToSet = user.displayName || (isAdmin ? 'مدیر سیستم (ادمین)' : 'دانشجوی گوگل');
      
      setStudentProfile((prev) => ({
        ...prev,
        name: nameToSet,
        email: user.email || prev.email,
        avatar: user.photoURL || prev.avatar,
        role: isAdmin ? 'admin' : 'student',
      }));

      setIsLoggedIn(true);
      setLoginMethod('GOOGLE');
      setCurrentPage('dashboard');
      closeModal();
      showToast(isAdmin ? 'ورود به عنوان مدیر سیستم (ادمین) با موفقیت انجام شد' : `ورود با موفقیت از طریق گوگل انجام شد (${nameToSet})`);
    } catch (error: any) {
      console.error('Google Auth Error:', error);
      showToast('خطا در ورود با حساب گوگل');
    }
  }, [closeModal, showToast]);

  const handleSsoLogin = useCallback(async (ssoName?: string) => {
    const currentName = (studentProfile.name && studentProfile.name !== 'دانشجوی سامانه') ? studentProfile.name : '';
    const nameToSet = ssoName?.trim() || currentName || 'دانشجوی گرامی';
    const updatedProf = {
      ...studentProfile,
      name: nameToSet,
    };
    setStudentProfile(updatedProf);
    setIsLoggedIn(true);
    setLoginMethod('SSO');
    setCurrentPage('dashboard');
    closeModal();

    if (auth.currentUser) {
      await setDoc(doc(db, 'users', auth.currentUser.uid), updatedProf, { merge: true }).catch(console.error);
    }

    showToast(`ورود با موفقیت از طریق SSO انجام شد (${nameToSet})`);
  }, [studentProfile, closeModal, showToast]);

  const handleFormLogin = useCallback((id: string, pass: string, nameInput?: string) => {
    if (id && pass) {
      let newName = studentProfile.name;
      if (nameInput && nameInput.trim()) {
        newName = nameInput.trim();
      } else if (id && isNaN(Number(id))) {
        newName = id.trim();
      } else if (!newName || newName === 'دانشجوی سامانه') {
        newName = 'دانشجوی گرامی';
      }

      const updatedProf = {
        ...studentProfile,
        name: newName,
        studentId: !isNaN(Number(id)) ? id.trim() : studentProfile.studentId,
      };

      setStudentProfile(updatedProf);
      setIsLoggedIn(true);
      setLoginMethod('FORM');
      setCurrentPage('dashboard');
      closeModal();

      if (auth.currentUser) {
        setDoc(doc(db, 'users', auth.currentUser.uid), updatedProf, { merge: true }).catch(console.error);
      }

      showToast(`ورود با موفقیت انجام شد (${newName})`);
      return true;
    }
    return false;
  }, [studentProfile, closeModal, showToast]);

  const handleLogout = useCallback(async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Signout error:', err);
    }
    setIsLoggedIn(false);
    setLoginMethod(null);
    setCurrentPage('login');
    setStudentProfile((prev) => ({
      ...prev,
      name: '',
    }));
    showToast('از حساب کاربری با موفقیت خارج شدید');
  }, [showToast]);

  const contextValue = useMemo(() => ({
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
    loginWithEmailPass,
    registerWithEmailPass,
    loginWithGoogle,
    handleLogout,
    isAuthLoading,
    toastMessage,
    showToast,
    instituteName,
    setInstituteName,
    isCompactFrame,
    setIsCompactFrame,
    currentPage,
    setCurrentPage,
    language,
    setLanguage,
    toggleLanguage,
    t,
  }), [
    activeModal,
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
    loginWithEmailPass,
    registerWithEmailPass,
    loginWithGoogle,
    handleLogout,
    isAuthLoading,
    toastMessage,
    showToast,
    instituteName,
    isCompactFrame,
    currentPage,
    language,
    toggleLanguage,
    t,
  ]);

  return (
    <DashboardContext.Provider value={contextValue}>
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
