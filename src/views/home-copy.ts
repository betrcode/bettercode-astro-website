import type { Lang } from '../i18n';
import { company, links, person } from '../site';

/**
 * The front page in both languages. The two versions say the same thing, each written as if in
 * that language from the start (docs/writing-guide.md, section 8). Strings marked `html` contain
 * links and are rendered with set:html; keep link text and the words around it on one line.
 */
const link = (href: string, text: string) => `<a href="${href}">${text}</a>`;

const sv: HomeCopy = {
  title: 'Better Code: Max Wenzin, systemutvecklare och arkitekt',
  nav: { label: 'Avsnitt', work: 'Arbete', company: 'Företaget', crisp: 'Crisp', contact: 'Kontakt' },
  hero: {
    eyebrow: `${company.name} · ${company.city} · sedan ${company.founded}`,
    title: 'Systemutvecklare och arkitekt',
    lead: `Jag heter ${person.name} och har byggt affärskritiska system i mer än 20 år. Better Code är mitt företag.`,
    contact: 'Hör av dig',
    cv: 'Läs mitt CV hos Crisp',
  },
  work: {
    eyebrow: 'Vad jag gör',
    title: 'Allt mellan kod och team',
    items: [
      {
        title: 'Systemutveckling',
        text: 'Jag bygger mest i Java och TypeScript men har erfarenhet av många språk. Ofta är det händelsedrivna system på AWS, med Kafka, gRPC och den databas som passar. Numera skriver AI-agenter det mesta av koden åt mig, men jag läser den och ansvarar för den.',
      },
      {
        title: 'AI i systemutveckling',
        text: 'Jag använder AI-agenter varje dag och hjälper team att ta reda på när de lönar sig och när man ska låta bli. Jag är också intresserad av hur en hel utvecklingsorganisation kan jobba effektivt med AI. Det dyker upp nya flaskhalsar, men de klassiska problemen finns kvar, som långsam CI/CD, dåliga tester och att teamen har kommit olika långt.',
      },
      {
        title: 'Arkitektur',
        text: 'Jag jobbar ofta med affärskritiska system som har många transaktioner, till exempel SaaS-tjänster. Jag håller affärslogiken skild från ramverk och infrastruktur och låter systemets delar prata med varandra genom händelser. Då går det att ändra en del utan att röra resten, och det blir enklare att släppa nya versioner.',
      },
      {
        title: 'Team',
        text: 'Jag har varit teamledare, utvecklingschef, produktägare och Scrum Master. Roligast är att bygga upp ett utvecklingsteam som tar eget ansvar för det de gör.',
      },
    ],
  },
  company: {
    eyebrow: 'Företaget',
    paragraphs: [
      `Better Code är mitt konsultbolag. Det har funnits sedan ${company.founded} och har sitt säte i ${company.city}. Jag tar mina uppdrag genom bolaget, för det mesta via Crisp.`,
    ],
  },
  crisp: {
    title: 'Konsult och delägare i Crisp',
    html: [
      `Sedan ${person.crispSince} tar jag uppdrag genom ${link(links.crisp.sv, 'Crisp')} i Stockholm, där jag också är en av ägarna. Crisp är ett konsultbolag utan anställda och utan chefer. Alla konsulter har egna bolag och väljer själva sina uppdrag.`,
      `Hur det fungerar kan du läsa i ${link(links.crispDna, 'Crisp DNA')} (på engelska), som är öppen källkod. Min konsultprofil och mitt CV finns på ${link(links.crispProfile.sv, 'crisp.se')}.`,
    ],
  },
  contact: {
    eyebrow: 'Kontakt',
    title: 'Hör av dig',
    lead: 'Enklast är att mejla mig.',
    crispHandle: 'Profil och CV',
  },
};

const en = {
  title: 'Better Code: Max Wenzin, software engineer and architect',
  nav: { label: 'Sections', work: 'Work', company: 'Company', crisp: 'Crisp', contact: 'Contact' },
  hero: {
    eyebrow: `${company.name} · ${company.city} · since ${company.founded}`,
    title: 'Software engineer and architect',
    lead: `I'm ${person.name}, and I've been building business-critical systems for more than 20 years. Better Code is my company.`,
    contact: 'Get in touch',
    cv: 'Read my CV at Crisp',
  },
  work: {
    eyebrow: 'What I do',
    title: 'Everything from code to teams',
    items: [
      {
        title: 'Software engineering',
        text: "I mostly build in Java and TypeScript, but I have experience with many languages. It's often event-driven systems on AWS, with Kafka, gRPC and whichever database fits. AI agents write most of the code for me now, but I read it and I answer for it.",
      },
      {
        title: 'AI in software engineering',
        text: "I use AI coding agents every day, and I help teams find out when they pay off and when to leave them alone. I'm also interested in how a whole engineering organisation can work effectively with AI. New bottlenecks turn up, but the classic problems are still there, like slow CI/CD, poor tests and some teams being further along than others.",
      },
      {
        title: 'Architecture',
        text: 'I often work on business-critical systems with a lot of transactions, such as SaaS products. I keep the business logic separate from frameworks and infrastructure, and let the parts of the system talk to each other through events. That way you can change one part without touching the rest, and new versions are easier to release.',
      },
      {
        title: 'Teams',
        text: "I've been team lead, development manager, product owner and Scrum Master. What I enjoy most is building up a development team that takes responsibility for its own work.",
      },
    ],
  },
  company: {
    eyebrow: 'The company',
    paragraphs: [
      `Better Code is my consulting company. It has been around since ${company.founded} and is based in ${company.city}. I take on client work through it, mostly via Crisp.`,
    ],
  },
  crisp: {
    title: 'Consultant and <span class="nowrap">co-owner</span> at Crisp',
    html: [
      `Since ${person.crispSince} I have worked with clients through ${link(links.crisp.en, 'Crisp')} in Stockholm, where I am also one of the owners. Crisp is a consulting company with no employees and no managers. All the consultants have their own companies and choose their own assignments.`,
      `You can read how it works in ${link(links.crispDna, 'Crisp DNA')}, which is open source. My consultant profile and CV are on ${link(links.crispProfile.en, 'crisp.se')}.`,
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Get in touch',
    lead: 'The easiest way is to email me.',
    crispHandle: 'Profile and CV',
  },
};

type HomeCopy = typeof en;

export const homeCopy: Record<Lang, HomeCopy> = { sv, en };
