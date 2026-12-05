import type { LocaleCode } from './locales';

/** Country targeting is limited to the five reviewed service pages. Language-only URLs remain stable. */
export const SERVICE_TOOLS = ['merge-pdf', 'split-pdf', 'compress-pdf', 'pdf-to-powerpoint', 'powerpoint-to-pdf'] as const;
export type ServiceTool = typeof SERVICE_TOOLS[number];
export const isServiceTool = (slug: string): slug is ServiceTool => (SERVICE_TOOLS as readonly string[]).includes(slug);
export const REGIONS = [
  { code: 'en-US', segment: 'en-us', language: 'en', name: 'English · United States', country: 'United States', ogLocale: 'en_US' },
  { code: 'en-IN', segment: 'en-in', language: 'en', name: 'English · India', country: 'India', ogLocale: 'en_IN' },
  { code: 'en-SA', segment: 'en-sa', language: 'en', name: 'English · Saudi Arabia', country: 'Saudi Arabia', ogLocale: 'en_SA' },
  { code: 'ar-SA', segment: 'ar-sa', language: 'ar', name: 'العربية · السعودية', country: 'المملكة العربية السعودية', ogLocale: 'ar_SA' },
  { code: 'fr-FR', segment: 'fr-fr', language: 'fr', name: 'Français · France', country: 'France', ogLocale: 'fr_FR' },
] as const satisfies readonly { code: string; segment: string; language: LocaleCode; name: string; country: string; ogLocale: string }[];
export type Region = typeof REGIONS[number];
export function getRegion(value: string): Region | undefined { return REGIONS.find(r => r.code.toLowerCase() === value.toLowerCase()); }
