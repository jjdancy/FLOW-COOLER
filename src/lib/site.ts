/**
 * The canonical public origin. Search engines and link previews always get
 * this URL, even on preview deployments or the *.vercel.app alias, so every
 * copy of the site points Google at one address.
 */
export const siteUrl = "https://theflowcooler.com";

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}
