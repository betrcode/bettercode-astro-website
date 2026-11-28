/**
 * The site's two languages. Swedish is the default and lives at the root; English lives under
 * /en/. The legacy articles and the archive exist in English only.
 */
export const langs = ['sv', 'en'] as const;
export type Lang = (typeof langs)[number];

/** The front page of each language. */
export const homePath: Record<Lang, string> = { sv: '/', en: '/en/' };

/** For og:locale. */
export const ogLocale: Record<Lang, string> = { sv: 'sv_SE', en: 'en_GB' };

/** The language search engines should show visitors who speak neither (hreflang x-default). */
export const fallbackLang: Lang = 'en';

export function otherLang(lang: Lang): Lang {
  return lang === 'sv' ? 'en' : 'sv';
}

/** Text in the layout and shared components, outside any one page. */
export const ui = {
  sv: {
    langName: 'Svenska',
    skip: 'Hoppa till innehållet',
    homeLabel: 'Better Code, startsidan',
    orgNr: 'Org.nr',
    country: 'Sverige',
    feedTitle: 'Better Code, arkivet (på engelska)',
    testRun: {
      running: (tests: number) => `Kör ${tests} tester…`,
      result: (tests: number) => `${tests} tester`,
      passed: (n: number) => `${n} godkända`,
      failed: (n: number) => `${n} underkända`,
      explainBefore: 'Ett',
      explainMiddle: 'och ett',
      explainAfter: 'i en matris av godkända och underkända tester.',
      run: '▶ Kör testerna',
      again: '▶ Kör igen',
    },
  },
  en: {
    langName: 'English',
    skip: 'Skip to content',
    homeLabel: 'Better Code, home',
    orgNr: 'Org. nr',
    country: 'Sweden',
    feedTitle: 'Better Code archive',
    testRun: {
      running: (tests: number) => `Running ${tests} tests…`,
      result: (tests: number) => `${tests} tests`,
      passed: (n: number) => `${n} passed`,
      failed: (n: number) => `${n} failed`,
      explainBefore: 'A',
      explainMiddle: 'and a',
      explainAfter: 'in a matrix of passing and failing tests.',
      run: '▶ Run the tests',
      again: '▶ Run again',
    },
  },
} as const;
