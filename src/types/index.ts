export type ActiveModal = 
  | null 
  | 'sparkles' 
  | 'settings' 
  | 'analytics' 
  | 'notifications' 
  | 'chat' 
  | 'sso' 
  | 'form_login' 
  | 'dropdown' 
  | 'three_dot' 
  | 'close_confirm'
  | 'profile';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'academic' | 'exam' | 'system';
}

export interface ChatMessage {
  id: string;
  sender: string;
  avatar: string;
  text: string;
  time: string;
  isMe: boolean;
  role: 'استاد' | 'دانشجو' | 'آموزش';
}

export interface StudentProfile {
  name: string;
  studentId: string;
  field: string;
  term: string;
  gpa: number;
  creditsPassed: number;
  creditsTotal: number;
  institute: string;
  email?: string;
  phone?: string;
  avatar?: string;
}

export interface DashboardContextType {
  activeModal: ActiveModal;
  setActiveModal: (modal: ActiveModal) => void;
  closeModal: () => void;
  notificationCount: number;
  chatCount: number;
  notifications: NotificationItem[];
  markNotificationsRead: () => void;
  messages: ChatMessage[];
  addChatMessage: (text: string) => void;
  studentProfile: StudentProfile;
  updateStudentProfile: (updated: Partial<StudentProfile>) => void;
  isLoggedIn: boolean;
  loginMethod: 'SSO' | 'FORM' | null;
  handleSsoLogin: (ssoName?: string) => void;
  handleFormLogin: (id: string, pass: string, nameInput?: string) => boolean;
  handleLogout: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  instituteName: string;
  setInstituteName: (name: string) => void;
  isCompactFrame: boolean;
  setIsCompactFrame: (compact: boolean | ((prev: boolean) => boolean)) => void;
}
