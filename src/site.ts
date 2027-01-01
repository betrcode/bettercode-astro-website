/** Facts about the company and the person, used across the site. Change them here only. */
import type { Lang } from './i18n';

export const company = {
  name: 'Better Code AB',
  orgNr: '556784-8295',
  founded: 2009,
  city: 'Stockholm',
} as const;

export const person = {
  name: 'Max Wenzin',
  /** Split so the address never appears whole in the HTML; src/scripts/email.ts joins it. */
  email: { user: 'max.wenzin', domain: 'bettercode.se' },
  crispSince: 2011,
} as const;

export const links = {
  linkedin: 'https://www.linkedin.com/in/maxwenzin/',
  github: 'https://github.com/betrcode',
  crispProfile: { sv: 'https://www.crisp.se/konsulter/max-wenzin', en: 'https://www.crisp.se/en/consultants/max-wenzin' },
  crisp: { sv: 'https://www.crisp.se/', en: 'https://www.crisp.se/en' },
  crispDna: 'https://dna.crisp.se/docs/index.html',
} as const;

export const siteTitle = 'Better Code';
export const siteDescription: Record<Lang, string> = {
  sv: 'Better Code AB är Max Wenzins konsultbolag i Stockholm. Max är systemutvecklare och arkitekt och har byggt affärskritiska system i mer än 20 år.',
  en: "Better Code AB is Max Wenzin's consulting company in Stockholm. Max is a software engineer and architect who has been building business-critical systems for more than 20 years.",
};

/**
 * Search engine switch. While false, every page has a noindex tag and robots.txt disallows
 * everything. On since launch on www.bettercode.se (2026-11-26); PR preview builds turn it off
 * with SEARCH_INDEXING=false (.github/workflows/preview.yml).
 */
export const searchIndexing = import.meta.env.SEARCH_INDEXING !== 'false';
