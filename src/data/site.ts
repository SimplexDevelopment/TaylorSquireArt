import siteData from "../content/site.json";

export type SiteCopy = {
  hero: {
    eyebrow: string;
    headline: string;
    copy: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
  };
  about: { heading: string; body: string };
  featured: { heading: string; linkLabel: string };
  contact: { heading: string; body: string };
  gallery: { eyebrow: string; heading: string; filterLabel: string };
};

export const site: SiteCopy = siteData as SiteCopy;
