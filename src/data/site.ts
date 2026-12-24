export type Lang = 'ar' | 'en';

export type SocialChannel = {
  id: 'facebook' | 'instagram' | 'tiktok' | 'whatsapp';
  label: { ar: string; en: string };
  ariaLabel: { ar: string; en: string };
  handle: string;
  url: string;
};

const env = import.meta.env;

function clean(value: string | undefined): string {
  return (value ?? '').trim();
}

function cleanDigits(value: string | undefined): string {
  return clean(value).replace(/\D/g, '');
}

const DEFAULT_WHATSAPP = '601156664012';
const DEFAULT_PHONE_DISPLAY = '+601156664012';
const DEFAULT_EMAIL = 'info@masaqak.com';
const DEFAULT_FACEBOOK = 'https://www.facebook.com/masaqak';
const DEFAULT_INSTAGRAM = 'https://www.instagram.com/masaqak/';
const DEFAULT_TIKTOK = 'https://www.tiktok.com/@masaqak';

const rawSiteUrl = clean(env.PUBLIC_SITE_URL).replace(/\/+$/, '');
const whatsappNumber = cleanDigits(env.PUBLIC_WHATSAPP_NUMBER) || DEFAULT_WHATSAPP;
const phoneDisplay = clean(env.PUBLIC_PHONE_DISPLAY) || DEFAULT_PHONE_DISPLAY;
const contactEmail = clean(env.PUBLIC_CONTACT_EMAIL) || DEFAULT_EMAIL;
const facebookUrl = clean(env.PUBLIC_FACEBOOK_URL) || DEFAULT_FACEBOOK;
const instagramUrl = clean(env.PUBLIC_INSTAGRAM_URL) || DEFAULT_INSTAGRAM;
const tiktokUrl = clean(env.PUBLIC_TIKTOK_URL) || DEFAULT_TIKTOK;
const whatsappBaseUrl = `https://wa.me/${whatsappNumber}`;

const socialChannels: SocialChannel[] = [
  {
    id: 'facebook',
    label: { ar: 'فيسبوك', en: 'Facebook' },
    ariaLabel: { ar: 'تابع مساقك على فيسبوك', en: 'Follow MASAQAK on Facebook' },
    handle: '@masaqak',
    url: facebookUrl,
  },
  {
    id: 'instagram',
    label: { ar: 'إنستغرام', en: 'Instagram' },
    ariaLabel: { ar: 'تابع مساقك على إنستغرام', en: 'Follow MASAQAK on Instagram' },
    handle: '@masaqak',
    url: instagramUrl,
  },
  {
    id: 'tiktok',
    label: { ar: 'تيك توك', en: 'TikTok' },
    ariaLabel: { ar: 'تابع مساقك على تيك توك', en: 'Follow MASAQAK on TikTok' },
    handle: '@masaqak',
    url: tiktokUrl,
  },
  {
    id: 'whatsapp',
    label: { ar: 'واتساب', en: 'WhatsApp' },
    ariaLabel: { ar: 'تواصل مع مساقك عبر واتساب', en: 'Contact MASAQAK on WhatsApp' },
    handle: phoneDisplay,
    url: whatsappBaseUrl,
  },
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
  whatsappUrl: whatsappBaseUrl,
  hasWhatsApp: whatsappNumber.length >= 7,
  phoneDisplay,
  hasPhone: phoneDisplay.length > 0,
  contactEmail,
  hasEmail: contactEmail.length > 0 && contactEmail.includes('@'),
  socialUsername: 'masaqak',
  socials: socialChannels.filter((s) => /^https?:\/\//i.test(s.url)),
  schemaSocials: [facebookUrl, instagramUrl, tiktokUrl].filter((u) => /^https?:\/\//i.test(u)),
  developerCredit: {
    label: 'Developed by',
    name: 'AsaasWeb.com',
    url: 'https://asaasweb.com',
  },
} as const;

export function hasDirectContact(): boolean {
  return SITE_CONFIG.hasWhatsApp || SITE_CONFIG.hasEmail || SITE_CONFIG.hasPhone;
}

export function buildAbsoluteUrl(pathname: string): string | null {
  if (!SITE_CONFIG.hasSiteUrl) return null;
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${SITE_CONFIG.siteUrl}${normalized}`;
}

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return SITE_CONFIG.whatsappUrl;
  return `${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${SITE_CONFIG.contactEmail}${query ? `?${query}` : ''}`;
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
