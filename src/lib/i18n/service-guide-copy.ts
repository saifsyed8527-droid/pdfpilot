import type { ResourceDictionary } from './resource-text';
const loaders: Record<string, () => Promise<{ default: ResourceDictionary }>> = {
  'es': () => import('./service-guides/es.json'),
  'pt-BR': () => import('./service-guides/pt-BR.json'),
  'de': () => import('./service-guides/de.json'),
  'fr': () => import('./service-guides/fr.json'),
  'hi': () => import('./service-guides/hi.json'),
  'id': () => import('./service-guides/id.json'),
  'zh-CN': () => import('./service-guides/zh-CN.json'),
  'ja': () => import('./service-guides/ja.json'),
  'ko': () => import('./service-guides/ko.json'),
  'ar': () => import('./service-guides/ar.json'),
  'ru': () => import('./service-guides/ru.json'),
  'it': () => import('./service-guides/it.json'),
  'zh-TW': () => import('./service-guides/zh-TW.json'),
  'bg': () => import('./service-guides/bg.json'),
  'ca': () => import('./service-guides/ca.json'),
  'nl': () => import('./service-guides/nl.json'),
  'el': () => import('./service-guides/el.json'),
  'ms': () => import('./service-guides/ms.json'),
  'pl': () => import('./service-guides/pl.json'),
  'sv': () => import('./service-guides/sv.json'),
  'th': () => import('./service-guides/th.json'),
  'tr': () => import('./service-guides/tr.json'),
  'uk': () => import('./service-guides/uk.json'),
  'vi': () => import('./service-guides/vi.json'),
  'sw': () => import('./service-guides/sw.json'),
};
export async function serviceGuideDictionary(locale: string): Promise<ResourceDictionary> {
  return loaders[locale] ? (await loaders[locale]()).default : {};
}
