import type { Lang } from '../i18n';
import { company, experienceYears, links, person } from '../site';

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
    title: 'Bättre kod och teamen som skriver den',
    lead: `Jag heter ${person.name} och har byggt affärskritiska system i mer än ${experienceYears()} år, som systemutvecklare och arkitekt. Better Code är mitt företag.`,
    contact: 'Hör av dig',
    cv: 'Läs mitt CV hos Crisp',
  },
  work: {
    eyebrow: 'Vad jag gör',
    title: 'Från koden upp till teamet',
    items: [
      {
        title: 'Systemutveckling',
        text: 'Det mesta jag bygger i dag är TypeScript, med Java och Kotlin på serversidan: händelsedrivna system på AWS, Kafka, gRPC och den databas som problemet kräver. Jag skriver sällan koden för hand längre, men jag läser den fortfarande och står för den.',
      },
      {
        title: 'AI i systemutveckling',
        text: 'AI-agenter som skriver kod förändrar hur en arbetsdag ser ut för en utvecklare. Jag använder dem varje dag och hjälper team att reda ut var de lönar sig, var de inte gör det och hur man håller kvaliteten uppe när det mesta av koden inte längre skrivs av en människa.',
      },
      {
        title: 'Arkitektur',
        text: 'Affärskritiska system med många transaktioner, ofta SaaS. Jag designar frikopplade, händelsedrivna system där affärslogiken hålls åtskild från ramverk och infrastruktur, och jag väljer moderna verktyg när de gör nytta. Ett system som byggs så är lätt att ändra, och en release blir ingen stor sak.',
      },
      {
        title: 'Att bygga team',
        text: 'Jag har varit teamledare, utvecklingschef, produktägare och Scrum Master. Det jag tycker allra mest om är att bygga utvecklingsteam som tar eget ansvar för det de bygger.',
      },
    ],
  },
  company: {
    eyebrow: 'Företaget',
    paragraphs: [
      `Better Code är mitt eget konsultbolag, grundat ${company.founded} och med säte i ${company.city}. Det är genom bolaget jag tar mina uppdrag, som utvecklare, som arkitekt eller för att bygga upp team.`,
      'Namnet säger vad jag bryr mig om: kod som nästa person kan läsa och tryggt ändra.',
    ],
  },
  crisp: {
    title: 'Konsult och delägare i Crisp',
    html: [
      `Sedan ${person.crispSince} tar jag uppdrag genom ${link(links.crisp.sv, 'Crisp')} i Stockholm, där jag också är en av ägarna. Crisp är ett ganska annorlunda konsultbolag: ett hem för oberoende IT-konsulter, utan anställda och utan chefer. Varje konsult driver sitt eget bolag och väljer sina egna uppdrag.`,
      `Hela modellen finns som öppen källkod i ${link(links.crispDna, 'Crisp DNA')} (på engelska). Min konsultprofil och mitt CV finns på ${link(links.crispProfile.sv, 'crisp.se')}.`,
    ],
  },
  contact: {
    eyebrow: 'Kontakt',
    title: 'Hör av dig',
    lead: 'Snabbast når du mig via e-post.',
    crispHandle: 'Profil och CV',
  },
};

const en = {
  title: 'Better Code: Max Wenzin, software engineer and architect',
  nav: { label: 'Sections', work: 'Work', company: 'Company', crisp: 'Crisp', contact: 'Contact' },
  hero: {
    eyebrow: `${company.name} · ${company.city} · since ${company.founded}`,
    title: 'Better code, and the teams that write it',
    lead: `I'm ${person.name}, a software engineer and architect with more than ${experienceYears()} years of building business-critical systems. Better Code is my company.`,
    contact: 'Get in touch',
    cv: 'Read my CV at Crisp',
  },
  work: {
    eyebrow: 'What I do',
    title: 'From the code up to the team',
    items: [
      {
        title: 'Hands-on engineering',
        text: 'Most of what I build these days is TypeScript, with Java and Kotlin on the backend: event-driven systems on AWS, Kafka, gRPC and whichever database the problem calls for. I rarely type the code by hand any more, but I still read it and answer for it.',
      },
      {
        title: 'AI in software engineering',
        text: "AI coding agents are changing what a working day looks like for a software engineer. I use them every day and help teams work out where they pay off, where they don't, and how to keep quality up when most of the code is no longer typed by a person.",
      },
      {
        title: 'Architecture',
        text: 'Business-critical, transaction-heavy systems, often SaaS. I design decoupled, event-driven systems that keep the business logic apart from frameworks and infrastructure, and I pick modern tools when they earn their place. Built that way, a system stays easy to change and a release is a non-event.',
      },
      {
        title: 'Building teams',
        text: "I've been team lead, development manager, product owner and Scrum Master. What I enjoy most is building engineering teams that take real ownership of what they make.",
      },
    ],
  },
  company: {
    eyebrow: 'The company',
    paragraphs: [
      `Better Code is my own consulting company, founded in ${company.founded} and based in ${company.city}. It's how I work with clients, as an engineer, architect and team builder.`,
      'The name says what I care about: code that the next person can read and safely change.',
    ],
  },
  crisp: {
    title: 'Consultant and <span class="nowrap">co-owner</span> at Crisp',
    html: [
      `Since ${person.crispSince} I have worked with clients through ${link(links.crisp.en, 'Crisp')} in Stockholm, where I am also one of the owners. Crisp is a rather different consulting company: a home for independent IT consultants, with no employees and no managers. Every consultant runs their own company and chooses their own assignments.`,
      `The whole model is open source as ${link(links.crispDna, 'Crisp DNA')}. My consultant profile and CV are on ${link(links.crispProfile.en, 'crisp.se')}.`,
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Get in touch',
    lead: 'Email is the quickest way to reach me.',
    crispHandle: 'Profile and CV',
  },
};

type HomeCopy = typeof en;

export const homeCopy: Record<Lang, HomeCopy> = { sv, en };
