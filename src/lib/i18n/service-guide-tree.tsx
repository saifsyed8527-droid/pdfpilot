import { cloneElement, isValidElement, type ReactNode } from 'react';
import { resourceText, type ResourceDictionary } from './resource-text';
import { localizedPath } from './url-strategy';
import { getLocale } from './locales';
import { getRegion } from './regions';

/** Pure render-time translation: preserves component identity, events, IDs, assets and processing values. */
export function guideText(words: ResourceDictionary, value: string): string {
  if (value.startsWith('Enlarge: ')) return resourceText(words, 'Enlarge:') + ' ' + resourceText(words, value.slice(9));
  return resourceText(words, value);
}
export function localizeGuideTree(node: ReactNode, words: ResourceDictionary, locale: string): ReactNode {
  if (locale === 'en' && Object.keys(words).length === 0) return node;
  const t = (value: string) => guideText(words, value);
  if (typeof node === 'string') return t(node);
  if (Array.isArray(node)) return node.map((child, i) => {
    const translated = localizeGuideTree(child, words, locale);
    return isValidElement(translated) && translated.key === null ? cloneElement(translated, { key: i }) : translated;
  });
  if (!isValidElement<Record<string, unknown>>(node)) return node;
  const props: Record<string, unknown> = {};
  if ('children' in node.props) props.children = localizeGuideTree(node.props.children as ReactNode, words, locale);
  for (const key of ['title', 'alt', 'caption', 'aria-label', 'data-label']) if (typeof node.props[key] === 'string') props[key] = t(node.props[key]);
  if (node.props.lang === 'en') { props.lang = locale; props.dir = getLocale(getRegion(locale)?.language ?? locale)?.dir ?? 'ltr'; }
  if (typeof node.props.href === 'string' && /^\/(?!\/|images\/|samples\/)/.test(node.props.href)) {
    const match = node.props.href.match(/^([^?#]*)(.*)$/)!;
    props.href = localizedPath(match[1], locale) + match[2];
  }
  if (Array.isArray(node.props.steps)) props.steps = node.props.steps.map(item => Object.fromEntries(Object.entries(item).map(([key, value]) => [key, ['title', 'text', 'alt'].includes(key) && typeof value === 'string' ? t(value) : value])));
  return cloneElement(node, props);
}
