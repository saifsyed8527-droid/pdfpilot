import { getRegion, isServiceTool } from './regions';
import resourceAliases from "./resource-aliases.json";
import { DEFAULT_LOCALE, isToolOnlyLocale, getLocale, getLocaleBySegment, type LocaleCode } from "./locales";
import { CORE_PAGE_PATHS, getCorePageKeyFromPath, type CorePageKey } from "./core-content";
import { getTool } from "@/lib/tools";
import { hasLocalizedTool } from "./indexable-locales";
import { isLaunchTool } from "@/lib/launch-catalog";

export function localizedPath(path: string, localeCode: string): string {
  const region = getRegion(localeCode);
  if (region) return isServiceTool(path.slice(1)) ? `/${region.segment}/${CORE_PAGE_PATHS[region.language][getCorePageKeyFromPath(path) ?? "home"] || path.slice(1)}` : localizedPath(path, region.language);
  const locale = getLocale(localeCode);
  if (!locale || locale.code === DEFAULT_LOCALE) return path;
  if (isToolOnlyLocale(locale.code) && path !== "/" && !isLaunchTool(path.slice(1))) return path;
  // A new English tool must not create a broken or unreviewed localized route.
  if (isLaunchTool(path.slice(1)) && !hasLocalizedTool(path.slice(1))) return path;
  const resourceAlias = (resourceAliases as Record<string,Record<string,string>>)[path]?.[locale.code];
  if (resourceAlias) return resourceAlias;
  const pageKey = getCorePageKeyFromPath(path);
  const slug = pageKey ? CORE_PAGE_PATHS[locale.code][pageKey] : path.replace(/^\//, "");
  return slug ? `/${locale.segment}/${slug}` : `/${locale.segment}`;
}

export function localizedCorePath(pageKey: CorePageKey, localeCode: LocaleCode): string {
  const englishPath = pageKey === "home" ? "/" : `/${CORE_PAGE_PATHS.en[pageKey]}`;
  return localizedPath(englishPath, localeCode);
}

export function localizedToolPath(slug: string, localeCode: LocaleCode): string {
  const coreKey = getCorePageKeyFromPath(`/${slug}`);
  return coreKey ? localizedCorePath(coreKey, localeCode) : localizedPath(`/${slug}`, localeCode);
}

export function parseLocalizedPath(pathname: string): { locale: LocaleCode; path: string; pageKey?: CorePageKey; toolPath?: string; region?: string } {
  const segments = pathname.split("/").filter(Boolean);
  const region = segments[0] ? getRegion(segments[0]) : undefined;
  if (region) {
    const base = getLocale(region.language)!;
    const parsed = parseLocalizedPath((base.segment ? `/${base.segment}` : "") + "/" + segments.slice(1).join("/"));
    return { ...parsed, region: region.code };
  }
  const locale = segments[0] ? getLocaleBySegment(segments[0]) : undefined;
  if (!locale || locale.code === DEFAULT_LOCALE) {
    const path = pathname || "/";
    const pageKey = getCorePageKeyFromPath(path);
    const toolPath = getTool(path)?.path;
    return { locale: DEFAULT_LOCALE, path, pageKey, toolPath };
  }
  const resourceCanonical = Object.entries(resourceAliases as Record<string, Record<string, string>>).find(([,values]) => Object.values(values).includes(pathname));
  if (resourceCanonical) return { locale: locale.code, path: resourceCanonical[0] };
  const slug = segments.slice(1).join("/");
  const pageKey = (Object.entries(CORE_PAGE_PATHS[locale.code]) as [CorePageKey, string][]).find(([, value]) => value === slug)?.[0];
  const tool = !pageKey && segments.length === 2 ? getTool(`/${segments[1]}`) : undefined;
  const path = pageKey ? (pageKey === "home" ? "/" : `/${CORE_PAGE_PATHS.en[pageKey]}`) : tool?.path ?? `/${slug}`;
  return { locale: locale.code, path, pageKey, toolPath: tool?.path };
}
