export interface Translations {
  [key: string]: string;
}

export const translations = {
  en: {
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.create': 'Create Post',
    'nav.calendar': 'Calendar',
    'nav.analytics': 'Analytics',
    'nav.history': 'Post History',
    'nav.team': 'Team',
    
    // Dashboard
    'dashboard.welcome': 'Welcome back, {{name}}!',
    'dashboard.subtitle': 'Ready to create amazing content today?',
    'dashboard.postsThisMonth': 'Posts This Month',
    'dashboard.totalEngagement': 'Total Engagement',
    'dashboard.scheduledPosts': 'Scheduled Posts',
    'dashboard.activePlatforms': 'Active Platforms',
    'dashboard.next': 'Next: {{time}}',
    
    // Post Creation
    'post.create': 'Create New Post',
    'post.content': 'Post Content',
    'post.placeholder': 'What\'s on your mind?',
    'post.platforms': 'Select Platforms',
    'post.media': 'Media Attachments',
    'post.mediaPlaceholder': 'https://example.com/image.jpg',
    'post.uploadText': 'Drop files here or click to upload',
    'post.uploadLimit': 'PNG, JPG, GIF, MP4 up to 10MB',
    'post.scheduleDate': 'Schedule Date',
    'post.profileKey': 'Profile Key (Optional)',
    'post.profileKeyPlaceholder': 'Enter Profile Key for multi-user posting',
    'post.saveDraft': 'Save Draft',
    'post.preview': 'Preview',
    'post.postNow': 'Post Now',
    'post.schedule': 'Schedule Post',
    'post.aiEnhanced': 'AI Enhanced',
    'post.aiSuggestions': 'AI Suggestions',
    
    // Calendar
    'calendar.title': 'Content Calendar',
    'calendar.sun': 'Sun',
    'calendar.mon': 'Mon',
    'calendar.tue': 'Tue',
    'calendar.wed': 'Wed',
    'calendar.thu': 'Thu',
    'calendar.fri': 'Fri',
    'calendar.sat': 'Sat',
    
    // Analytics
    'analytics.quick': 'Quick Analytics',
    'analytics.engagementRate': 'Engagement Rate',
    'analytics.reach': 'Reach',
    'analytics.postFrequency': 'Post Frequency',
    'analytics.perDay': '/day',
    
    // Recent Posts
    'recent.title': 'Recent Posts',
    'recent.viewAll': 'View all',
    'recent.published': 'Published',
    'recent.scheduled': 'Scheduled',
    'recent.hoursAgo': 'h ago',
    'recent.tomorrow': 'Tomorrow, {{time}}',
    
    // Platform Performance
    'performance.title': 'Platform Performance',
    
    // General
    'general.login': 'Login',
    'general.logout': 'Logout',
    'general.loading': 'Loading...',
    'general.error': 'An error occurred',
    'general.success': 'Success!',
    'general.cancel': 'Cancel',
    'general.save': 'Save',
    'general.delete': 'Delete',
    'general.edit': 'Edit',
    
    // Theme and Language
    'theme.light': 'Light Mode',
    'theme.dark': 'Dark Mode',
    'lang.english': 'English',
    'lang.thai': 'ไทย',
    
    // PWA
    'pwa.install': 'Install SocialFlow',
    'pwa.experience': 'Get the app experience',
    'pwa.installButton': 'Install',
    'pwa.dismiss': 'Dismiss',
    
    // Notifications
    'notification.postScheduled': 'Post scheduled successfully! 🚀',
    'notification.postPublished': 'Post published successfully! 🎉',
    'notification.postDeleted': 'Post deleted successfully',
    'notification.settingsSaved': 'Settings saved successfully',
    'notification.welcome': 'Welcome to SocialFlow! 👋',
    'notification.unauthorized': 'You are logged out. Logging in again...',
    
    // Errors
    'error.noApiKey': 'Ayrshare API key not configured',
    'error.postCreation': 'Failed to create post',
    'error.postDeletion': 'Failed to delete post',
    'error.settingsUpdate': 'Failed to update settings',
    'error.dataLoad': 'Failed to load data',
  },
  th: {
    // Navigation
    'nav.dashboard': 'แดชบอร์ด',
    'nav.create': 'สร้างโพสต์',
    'nav.calendar': 'ปฏิทิน',
    'nav.analytics': 'วิเคราะห์',
    'nav.history': 'ประวัติโพสต์',
    'nav.team': 'ทีม',
    
    // Dashboard
    'dashboard.welcome': 'ยินดีต้อนรับกลับมา, {{name}}!',
    'dashboard.subtitle': 'พร้อมสร้างเนื้อหาที่น่าทึ่งวันนี้หรือยัง?',
    'dashboard.postsThisMonth': 'โพสต์เดือนนี้',
    'dashboard.totalEngagement': 'การมีส่วนร่วมทั้งหมด',
    'dashboard.scheduledPosts': 'โพสต์ที่กำหนดเวลา',
    'dashboard.activePlatforms': 'แพลตฟอร์มที่ใช้งาน',
    'dashboard.next': 'ถัดไป: {{time}}',
    
    // Post Creation
    'post.create': 'สร้างโพสต์ใหม่',
    'post.content': 'เนื้อหาโพสต์',
    'post.placeholder': 'คุณกำลังคิดอะไรอยู่?',
    'post.platforms': 'เลือกแพลตฟอร์ม',
    'post.media': 'ไฟล์สื่อที่แนบ',
    'post.mediaPlaceholder': 'https://example.com/image.jpg',
    'post.uploadText': 'วางไฟล์ที่นี่หรือคลิกเพื่ออัปโหลด',
    'post.uploadLimit': 'PNG, JPG, GIF, MP4 ขนาดไม่เกิน 10MB',
    'post.scheduleDate': 'กำหนดวันที่',
    'post.profileKey': 'Profile Key (ไม่บังคับ)',
    'post.profileKeyPlaceholder': 'ใส่ Profile Key สำหรับการโพสต์แบบหลายผู้ใช้',
    'post.saveDraft': 'บันทึกร่าง',
    'post.preview': 'ดูตัวอย่าง',
    'post.postNow': 'โพสต์ทันที',
    'post.schedule': 'กำหนดเวลาโพสต์',
    'post.aiEnhanced': 'ปรับปรุงด้วย AI',
    'post.aiSuggestions': 'คำแนะนำ AI',
    
    // Calendar
    'calendar.title': 'ปฏิทินเนื้อหา',
    'calendar.sun': 'อา',
    'calendar.mon': 'จ',
    'calendar.tue': 'อ',
    'calendar.wed': 'พ',
    'calendar.thu': 'พฤ',
    'calendar.fri': 'ศ',
    'calendar.sat': 'ส',
    
    // Analytics
    'analytics.quick': 'วิเคราะห์แบบด่วน',
    'analytics.engagementRate': 'อัตราการมีส่วนร่วม',
    'analytics.reach': 'การเข้าถึง',
    'analytics.postFrequency': 'ความถี่การโพสต์',
    'analytics.perDay': '/วัน',
    
    // Recent Posts
    'recent.title': 'โพสต์ล่าสุด',
    'recent.viewAll': 'ดูทั้งหมด',
    'recent.published': 'เผยแพร่แล้ว',
    'recent.scheduled': 'กำหนดเวลาแล้ว',
    'recent.hoursAgo': 'ชม.ที่แล้ว',
    'recent.tomorrow': 'พรุ่งนี้, {{time}}',
    
    // Platform Performance
    'performance.title': 'ประสิทธิภาพแพลตฟอร์ม',
    
    // General
    'general.login': 'เข้าสู่ระบบ',
    'general.logout': 'ออกจากระบบ',
    'general.loading': 'กำลังโหลด...',
    'general.error': 'เกิดข้อผิดพลาด',
    'general.success': 'สำเร็จ!',
    'general.cancel': 'ยกเลิก',
    'general.save': 'บันทึก',
    'general.delete': 'ลบ',
    'general.edit': 'แก้ไข',
    
    // Theme and Language
    'theme.light': 'โหมดสว่าง',
    'theme.dark': 'โหมดมืด',
    'lang.english': 'English',
    'lang.thai': 'ไทย',
    
    // PWA
    'pwa.install': 'ติดตั้ง SocialFlow',
    'pwa.experience': 'รับประสบการณ์แอป',
    'pwa.installButton': 'ติดตั้ง',
    'pwa.dismiss': 'ปิด',
    
    // Notifications
    'notification.postScheduled': 'กำหนดเวลาโพสต์สำเร็จแล้ว! 🚀',
    'notification.postPublished': 'เผยแพร่โพสต์สำเร็จแล้ว! 🎉',
    'notification.postDeleted': 'ลบโพสต์สำเร็จแล้ว',
    'notification.settingsSaved': 'บันทึกการตั้งค่าสำเร็จแล้ว',
    'notification.welcome': 'ยินดีต้อนรับสู่ SocialFlow! 👋',
    'notification.unauthorized': 'คุณออกจากระบบแล้ว กำลังเข้าสู่ระบบใหม่...',
    
    // Errors
    'error.noApiKey': 'ยังไม่ได้กำหนดค่า Ayrshare API key',
    'error.postCreation': 'ไม่สามารถสร้างโพสต์ได้',
    'error.postDeletion': 'ไม่สามารถลบโพสต์ได้',
    'error.settingsUpdate': 'ไม่สามารถอัปเดตการตั้งค่าได้',
    'error.dataLoad': 'ไม่สามารถโหลดข้อมูลได้',
  }
};

export type Language = 'en' | 'th';

export class I18n {
  private currentLanguage: Language = 'en';
  
  constructor() {
    // Get language from localStorage or browser preference
    const saved = localStorage.getItem('language') as Language;
    const browserLang = navigator.language.startsWith('th') ? 'th' : 'en';
    this.currentLanguage = saved || browserLang;
  }
  
  setLanguage(lang: Language) {
    this.currentLanguage = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
  }
  
  getLanguage(): Language {
    return this.currentLanguage;
  }
  
  t(key: string, variables?: Record<string, string>): string {
    const currentLangTranslations = translations[this.currentLanguage] as Record<string, string>;
    const englishTranslations = translations.en as Record<string, string>;
    let text = currentLangTranslations[key] || englishTranslations[key] || key;
    
    if (variables) {
      Object.entries(variables).forEach(([variable, value]) => {
        text = text.replace(new RegExp(`{{${variable}}}`, 'g'), value);
      });
    }
    
    return text;
  }
}

export const i18n = new I18n();

// React hook for using translations
export function useTranslation() {
  return {
    t: (key: string, variables?: Record<string, string>) => i18n.t(key, variables),
    language: i18n.getLanguage(),
    setLanguage: (lang: Language) => i18n.setLanguage(lang),
  };
}
