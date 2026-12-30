import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export const languages = ['en', 'de'] as const;
export type Language = (typeof languages)[number];

export const routes = {
  home: { en: '/', de: '/de/' },
  about: { en: '/about/', de: '/de/ueber-mich/' },
  research: { en: '/research/', de: '/de/sicherheitsforschung/' },
  projects: { en: '/projects/', de: '/de/projekte/' },
  certifications: { en: '/certifications/', de: '/de/zertifikate/' },
  contact: { en: '/contact/', de: '/de/kontakt/' },
};
export type Page = keyof typeof routes;
export const pages = Object.keys(routes) as Page[];

export const labels = {
  en: {
    home: 'Home', about: 'About', research: 'Research', projects: 'Projects',
    certifications: 'Certifications', contact: 'Contact',
    email: 'Email me', menu: 'Menu', close: 'Close', skip: 'Skip to content', navigation: 'Main navigation',
    all: 'All', next: 'Next', profile: 'Profile', studies: 'In progress', earned: 'Earned',
    projectStatus: { open: 'Open pull request', merged: 'Merged pull request', closed: 'Closed pull request' },
    status: { open: 'Open', merged: 'Merged', closed: 'Closed', resolved: 'Resolved', accepted: 'Accepted', published: 'Published' },
    rating: { low: 'Low', medium: 'Medium', high: 'High', critical: 'Critical' },
  },
  de: {
    home: 'Startseite', about: 'Über mich', research: 'Sicherheitsforschung', projects: 'Projekte',
    certifications: 'Zertifikate', contact: 'Kontakt',
    email: 'E-Mail schreiben', menu: 'Menü', close: 'Schließen', skip: 'Zum Inhalt', navigation: 'Hauptnavigation',
    all: 'Alle', next: 'Weiter', profile: 'Profil', studies: 'In Vorbereitung', earned: 'Erworben',
    projectStatus: { open: 'Offener Pull Request', merged: 'Integrierter Pull Request', closed: 'Geschlossener Pull Request' },
    status: { open: 'Offen', merged: 'Integriert', closed: 'Geschlossen', resolved: 'Behoben', accepted: 'Angenommen', published: 'Veröffentlicht' },
    rating: { low: 'Niedrig', medium: 'Mittel', high: 'Hoch', critical: 'Kritisch' },
  },
};

export type Person = CollectionEntry<'person'>['data'];
export type Story = CollectionEntry<'stories'>['data'] & {
  id: string;
  links: Record<Language, string>;
  copy: Record<Language, CollectionEntry<'translations'>>;
};

export async function getPerson() {
  const entry = await getEntry('person', 'person');
  if (!entry) throw Error('Missing person.md');
  return entry.data;
}

export async function readStories(): Promise<Story[]> {
  const records = await getCollection('stories');
  const translations = await getCollection('translations');
  const byId = new Map(translations.map(entry => [entry.id, entry]));
  function translation(id: string) {
    const entry = byId.get(id);
    if (!entry || !entry.body?.trim()) throw Error('Missing translation or empty body in ' + id + '.md');
    byId.delete(id);
    return entry;
  }
  const stories = records.map(({ data, id }) => {
    const base = routes[data.category];
    const links = { en: base.en + data.slug.en + '/', de: base.de + data.slug.de + '/' };
    return { ...data, id, links, copy: { en: translation(id + '/en'), de: translation(id + '/de') } };
  });
  if (byId.size) throw Error('No matching record for ' + [...byId.keys()].join(', '));
  for (const section of ['research', 'projects']) {
    if (stories.filter(s => s.category === section && s.featured).length !== 1)
      throw Error('Mark exactly one ' + section + ' story as featured.');
  }
  return stories.sort((a, b) => b.date.localeCompare(a.date));
}

export function dateLabel(date: string, lang: Language) {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'de-DE', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(date));
}

export function summary(story: Story, lang: Language) {
  const { status, severity } = story;
  const text = labels[lang];
  if (story.category === 'projects' && (status === 'open' || status === 'merged' || status === 'closed'))
    return text.projectStatus[status];
  return [severity?.[lang], text.status[status]].filter(Boolean).join(' · ');
}

export interface View {
  lang: Language;
  page: Page;
  person: Person;
  stories: Story[];
  profile: CollectionEntry<'profile'>;
  story?: Story;
}
