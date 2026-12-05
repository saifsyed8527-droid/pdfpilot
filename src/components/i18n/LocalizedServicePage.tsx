import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getLocale, getLocaleBySegment } from '@/lib/i18n/locales';
import { getRegion, isServiceTool } from '@/lib/i18n/regions';
import { parseLocalizedPath, localizedPath } from '@/lib/i18n/url-strategy';
import { getHreflangLanguagesMap } from '@/lib/i18n/hreflang';
import { serviceGuideDictionary } from '@/lib/i18n/service-guide-copy';
import { guideText, localizeGuideTree } from '@/lib/i18n/service-guide-tree';
import source from '@/lib/i18n/service-guides/source.json';
import regionalNotes from '@/lib/i18n/service-guides/regional-notes.json';
import { JsonLd } from '@/components/seo/JsonLd';
import { getSoftwareApplicationSchema, getBreadcrumbSchema } from '@/lib/seo';
import { TOOL_WORKSPACES } from '@/lib/i18n/tool-workspaces';
import { IntentPresentation } from '@/components/pseo/IntentPresentation';
import { SITE_PRIVACY } from '@/lib/i18n/site-privacy';
import { ServiceGuideLocale } from './ServiceGuideLocale';
import styles from './localized-service.module.css';
import { WorkspaceLocaleProvider } from './WorkspaceText';
import { workspaceDictionary } from '@/lib/i18n/workspace-dictionary';

const guides = {
  'merge-pdf': () => import('@/app/(english)/merge-pdf/merge-pdf-guide').then(m => m.MergePdfGuide),
  'split-pdf': () => import('@/app/(english)/split-pdf/split-pdf-guide').then(m => m.SplitPdfGuide),
  'compress-pdf': () => import('@/app/(english)/compress-pdf/compress-pdf-guide').then(m => m.CompressPdfGuide),
  'pdf-to-powerpoint': () => import('@/app/(english)/pdf-to-powerpoint/pdf-to-powerpoint-guide').then(m => m.PdfToPowerpointGuide),
  'powerpoint-to-pdf': () => import('@/app/(english)/powerpoint-to-pdf/powerpoint-to-pdf-guide').then(m => m.PowerpointToPdfGuide),
};
export function resolveServicePage(segment: string, parts: string[] = []) {
  const region = getRegion(segment), language = region ? getLocale(region.language) : getLocaleBySegment(segment);
  if (!language?.active || parts.length !== 1 || (!region && language.code === 'en')) return undefined;
  const parsed = parseLocalizedPath(`/${segment}/${parts.join('/')}`);
  const slug = parsed.path.slice(1);
  if (!isServiceTool(slug)) return undefined;
  return { slug, language, region, locale: region?.code ?? language.code, requested: `/${segment}/${parts.join('/')}` };
}
type ServicePage = NonNullable<ReturnType<typeof resolveServicePage>>;
async function copy(page: ServicePage) {
  const words = await serviceGuideDictionary(page.language.code), t = (text: string) => guideText(words, text), text = source[page.slug];
  const name = t(text.name), country = page.region ? t(page.region.country) : '';
  return { words, t, name, intro: t(text.intro), title: page.region ? `${name} — ${country} | PDFPilot` : t(text.title), description: t(text.description), canonical: localizedPath(`/${page.slug}`, page.locale) };
}
export async function serviceMetadata(page: ServicePage): Promise<Metadata> {
  const c = await copy(page), image = `/og/${page.slug}.png`;
  return { title: { absolute: c.title }, description: c.description, robots: { index: true, follow: true },
    alternates: { canonical: c.canonical, languages: getHreflangLanguagesMap(`/${page.slug}`) },
    openGraph: { type: 'website', siteName: 'PDFPilot', title: c.title, description: c.description, url: c.canonical, locale: page.region?.ogLocale ?? page.language.ogLocale, images: [{ url: image, width: 1200, height: 630, alt: c.name }] },
    twitter: { card: 'summary_large_image', title: c.title, description: c.description, images: [image] } };
}
export async function LocalizedServicePage({ page }: { page: ServicePage }) {
  const c = await copy(page);
  const workspaceWords = { ...await workspaceDictionary(page.language.code), ...c.words };
  if (page.requested !== c.canonical) permanentRedirect(c.canonical);
  const Workspace = TOOL_WORKSPACES[page.slug], Guide = await guides[page.slug]();
  if (!Workspace) notFound();
  return <>
    <JsonLd data={[getSoftwareApplicationSchema({ name: c.name, path: c.canonical, description: c.description, inLanguage: page.locale }), getBreadcrumbSchema([{ name: c.t('Home'), path: localizedPath('/', page.language.code) }, { name: c.name, path: c.canonical }])]} />
    <div id={`${page.slug}-tool`} tabIndex={-1}>
      <WorkspaceLocaleProvider locale={page.language.code} words={workspaceWords}><IntentPresentation title={c.name} description={c.intro} privacy={SITE_PRIVACY[page.language.code]}><Workspace locale={page.language.code} /></IntentPresentation></WorkspaceLocaleProvider>
    </div>
    <div className={styles.service} lang={page.locale} dir={page.language.dir} data-service-guide>
      {page.region && <aside className={styles.region} aria-label={page.region.name}>
        <strong>{page.region.name}</strong>
        <p>{regionalNotes[page.region.code][page.slug]}</p>
      </aside>}
      {page.language.code !== 'en' && <p className={styles.evidence}>{c.t('English interface example. The controls on this page use your selected language.')}</p>}
      <ServiceGuideLocale locale={page.locale} words={c.words}>{localizeGuideTree(Guide(), c.words, page.locale)}</ServiceGuideLocale>
    </div>
  </>;
}
