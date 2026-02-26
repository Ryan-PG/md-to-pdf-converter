export type Lang = 'en' | 'fa';
export interface LanguageConfig {
  title: string;
  editor: string;
  preview: string;
  placeholder: string;
  upload: string;
  clear: string;
  convert: string;
  theme: string;
  language: string;
  direction: 'ltr' | 'rtl';
  fontFamily: string;
}
export const translations: Record<Lang, LanguageConfig> = {
  en: {
    title: 'MD Press',
    editor: 'Composition',
    preview: 'Output Preview',
    placeholder: 'Begin typing your markdown content...',
    upload: 'Import MD',
    clear: 'Reset',
    convert: 'Export PDF',
    theme: 'Appearance',
    language: 'Persian',
    direction: 'ltr',
    fontFamily: 'font-sans',
  },
  fa: {
    title: 'ام‌دی پرس',
    editor: 'تألیف متن',
    preview: 'پیش‌نمایش خ��وجی',
    placeholder: 'نوشتن محتوای مارک‌داون را شروع کنید...',
    upload: 'بارگذاری فایل',
    clear: 'بازنشانی',
    convert: 'خروجی PDF',
    theme: 'ظاهر برن��مه',
    language: 'English',
    direction: 'rtl',
    fontFamily: 'font-estedad',
  },
};
/**
 * Detects if the primary language of the text is RTL (Persian/Arabic).
 * Uses a weighted approach for better accuracy with mixed content.
 */
export function detectDirection(text: string): 'rtl' | 'ltr' {
  if (!text) return 'ltr';
  // Clean text of common punctuation and numbers which are neutral.
  const cleanText = text.replace(/[0-9\s!@#$%^&*()_+={}[\]:;"'<>,.?/\\|`~-]/g, '');
  if (!cleanText) return 'ltr';
  // Persian/Arabic Unicode range check using a string-based approach to avoid lint issues with character classes
  const isRtlChar = (char: string) => {
    const code = char.charCodeAt(0);
    return (code >= 0x0600 && code <= 0x06FF) || 
           (code >= 0x0750 && code <= 0x077F) || 
           (code >= 0xFB50 && code <= 0xFDFF) || 
           (code >= 0xFE70 && code <= 0xFEFF);
  };
  const sample = cleanText.slice(0, 100);
  let rtlCount = 0;
  for (const char of sample) {
    if (isRtlChar(char)) rtlCount++;
  }
  return rtlCount > (sample.length / 2) ? 'rtl' : 'ltr';
}