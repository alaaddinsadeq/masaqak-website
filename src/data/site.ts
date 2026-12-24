export type Lang = 'ar' | 'en';

export type SocialChannel = {
  id: 'instagram' | 'linkedin' | 'facebook' | 'x' | 'tiktok';
  label: { ar: string; en: string };
  url: string;
};

const env = import.meta.env;

function clean(value: string | undefined): string {
  return (value ?? '').trim();
}

function cleanDigits(value: string | undefined): string {
  return clean(value).replace(/\D/g, '');
}

const rawSiteUrl = clean(env.PUBLIC_SITE_URL).replace(/\/+$/, '');
const whatsappNumber = cleanDigits(env.PUBLIC_WHATSAPP_NUMBER);
const phoneDisplay = clean(env.PUBLIC_PHONE_DISPLAY);
const contactEmail = clean(env.PUBLIC_CONTACT_EMAIL);

const socialCandidates: SocialChannel[] = [
  { id: 'instagram', label: { ar: 'إنستغرام', en: 'Instagram' }, url: clean(env.PUBLIC_INSTAGRAM_URL) },
  { id: 'linkedin', label: { ar: 'لينكدإن', en: 'LinkedIn' }, url: clean(env.PUBLIC_LINKEDIN_URL) },
  { id: 'facebook', label: { ar: 'فيسبوك', en: 'Facebook' }, url: clean(env.PUBLIC_FACEBOOK_URL) },
  { id: 'x', label: { ar: 'إكس (X)', en: 'X' }, url: clean(env.PUBLIC_X_URL) },
  { id: 'tiktok', label: { ar: 'تيك توك', en: 'TikTok' }, url: clean(env.PUBLIC_TIKTOK_URL) },
];

export const SITE_CONFIG = {
  nameAr: 'مساقك',
  nameEn: 'MASAQAK',
  fullTitleAr: 'مساقك للخدمات والاستشارات الطلابية',
  fullTitleEn: 'MASAQAK Student Services & Consulting',
  taglineAr: 'مساقك يبدأ هنا',
  taglineEn: 'Your path starts here',
  country: 'Malaysia',
  countryAr: 'ماليزيا',
  siteUrl: rawSiteUrl,
  hasSiteUrl: rawSiteUrl.length > 0,
  whatsappNumber,
  hasWhatsApp: whatsappNumber.length >= 7,
  phoneDisplay,
  hasPhone: phoneDisplay.length > 0,
  contactEmail,
  hasEmail: contactEmail.length > 0 && contactEmail.includes('@'),
  socials: socialCandidates.filter((s) => /^https?:\/\//i.test(s.url)),
} as const;

export function hasDirectContact(): boolean {
  return SITE_CONFIG.hasWhatsApp || SITE_CONFIG.hasEmail || SITE_CONFIG.hasPhone;
}

export function buildAbsoluteUrl(pathname: string): string | null {
  if (!SITE_CONFIG.hasSiteUrl) return null;
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${SITE_CONFIG.siteUrl}${normalized}`;
}

export function buildWhatsAppUrl(message: string): string | null {
  if (!SITE_CONFIG.hasWhatsApp) return null;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string | null {
  if (!SITE_CONFIG.hasEmail) return null;
  return `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const ROUTES = [
  '/',
  '/about/',
  '/services/',
  '/services/admissions/',
  '/services/consultancy/',
  '/services/student-services/',
  '/faq/',
  '/contact/',
  '/privacy/',
] as const;

export function localizePath(lang: Lang, routePath: string): string {
  const cleanRoute = routePath.startsWith('/') ? routePath : `/${routePath}`;
  const withTrailing = cleanRoute.endsWith('/') ? cleanRoute : `${cleanRoute}/`;
  return `/${lang}${withTrailing}`;
}

export function alternateLang(lang: Lang): Lang {
  return lang === 'ar' ? 'en' : 'ar';
}
