import { getRegion } from '@/lib/i18n/regions';
import DocumentShell from "@/components/DocumentShell";
import { getLocale, getLocaleBySegment } from "@/lib/i18n/locales";
export { metadata, viewport } from "@/components/DocumentShell";
/** Unknown single segments may be English pSEO routes; page resolution owns 404s. */
export default async function LocaleLayout({children, params}: {children: React.ReactNode; params: Promise<{locale:string}>}) {
  const {locale:segment} = await params;
  const region = getRegion(segment);
  const locale = getLocale(region?.language ?? "") ?? getLocaleBySegment(segment) ?? getLocale("en")!;
  return <DocumentShell locale={locale} htmlLang={region?.code}>{children}</DocumentShell>;
}
