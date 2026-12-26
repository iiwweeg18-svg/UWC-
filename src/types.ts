export type Lang = 'ar' | 'en' | 'fr' | 'es' | 'hi' | 'zh';
export type Theme = 'dark' | 'light';
export type TabId =
  | 'overview'
  | 'countries'
  | 'colleges'
  | 'calculator'
  | 'news'
  | 'practice'
  | 'mentor'
  | 'checklist'
  | 'about';

export type Region = 'Africa' | 'Asia' | 'Europe' | 'Americas' | 'Oceania';
export type EligibilityStatus = 'nc' | 'gsp' | 'special';

export interface Country {
  code: string;
  ar: string;
  en: string;
  fr?: string;
  es?: string;
  hi?: string;
  zh?: string;
  region: Region;
  status: EligibilityStatus;
  arab?: boolean;
  pinOrder?: number;
}

export interface College {
  id: string;
  shortName: string;
  nameAr: string;
  nameEn: string;
  nameFr?: string;
  nameEs?: string;
  nameHi?: string;
  nameZh?: string;
  countryCode: string;
  countryAr: string;
  countryEn: string;
  cityAr: string;
  cityEn: string;
  region: Region;
  founded: number;
  students: number;
  ageRange: string;
  languages: string[];
  settingAr: string;
  settingEn: string;
  focusAr: string[];
  focusEn: string[];
  summaryAr: string;
  summaryEn: string;
  climateAr: string;
  climateEn: string;
  casHighlightAr: string;
  casHighlightEn: string;
  boardingAr: string;
  boardingEn: string;
  interiorDescAr?: string;
  interiorDescEn?: string;
  website: string;
  applyUrl: string;
  portalUrl: string;
  image?: string;
  interiorImage?: string;
  accentFrom: string;
  accentTo: string;
  initials: string;
}

export interface NewsItem {
  id: string;
  hoursAgo: number;
  category: 'cycle' | 'scholarship' | 'campus' | 'guidance';
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  sourceAr: string;
  sourceEn: string;
  url: string;
}

export interface PracticePrompt {
  id: string;
  type: 'essay' | 'interview';
  categoryAr: string;
  categoryEn: string;
  promptAr: string;
  promptEn: string;
  suggestedWords: number;
  rubricAr: string[];
  rubricEn: string[];
  tipAr: string;
  tipEn: string;
}

export interface ChecklistItem {
  id: string;
  category: 'documents' | 'essays' | 'academics' | 'financial' | 'interview';
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  isCustom?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: 'gemini' | 'offline';
  timestamp: number;
}
