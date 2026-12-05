'use client';
import { createContext, useContext, type ReactNode } from 'react';
import { localizeGuideTree } from '@/lib/i18n/service-guide-tree';
import type { ResourceDictionary } from '@/lib/i18n/resource-text';
const Context = createContext<{ locale: string; words: ResourceDictionary }>({ locale: 'en', words: {} });
export function ServiceGuideLocale({ locale, words, children }: { locale: string; words: ResourceDictionary; children: ReactNode }) {
  return <Context.Provider value={{ locale, words }}>{children}</Context.Provider>;
}
export function useGuideTranslation() {
  const { locale, words } = useContext(Context);
  return (node: ReactNode) => localizeGuideTree(node, words, locale);
}
