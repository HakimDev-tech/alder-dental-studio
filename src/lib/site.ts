export const SITE_URL = "https://alder-dental-studio-abdelhakimkoumad-5510s-projects.vercel.app";
export const SITE_HOSTNAME = new URL(SITE_URL).hostname;
export const SITE_NAME = "Alder Dental Studio";
export const SITE_TAGLINE = "Calm, unhurried dentistry designed around comfort.";
export const SITE_DESCRIPTION =
  "Preventive, restorative, and cosmetic dental care in a quiet modern setting. Explore first-visit guidance, fictional sample team profiles, and request-a-window booking preview.";

export function buildCanonicalUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(
    `${SITE_URL}${normalized === "/" ? "/" : normalized}`
  ).toString();
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
