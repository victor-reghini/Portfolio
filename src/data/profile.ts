import type { Language, Profile } from '../types';
import { translations } from './translations';
import { LANGUAGES } from '../lib/i18n';

const byLang = (pick: (l: Language) => string): Record<Language, string> =>
  Object.fromEntries(LANGUAGES.map((l) => [l, pick(l)])) as Record<Language, string>;

const metric = (key: keyof Profile['hero']['metrics']) => ({
  value: byLang((l) => translations[l].hero.metrics[key].value),
  label: byLang((l) => translations[l].hero.metrics[key].label),
});

/** Perfil padrão (usado enquanto o Firestore não tem o documento `site/profile`). */
export const defaultProfile: Profile = {
  email: 'victor.hugo.mrts@gmail.com',
  phone: '+55 (44) 99853-8784',
  whatsappNumber: '5544998538784',
  whatsappMessage: byLang(() => 'Olá Victor, vi seu portfólio e gostaria de conversar.'),
  githubUser: 'victor-reghini',
  linkedinUrl: 'https://linkedin.com/in/victorhugoreghini',
  hero: {
    greeting: byLang((l) => translations[l].hero.greeting),
    title: byLang((l) => translations[l].hero.title),
    subtitle: byLang((l) => translations[l].hero.subtitle),
    specialization: byLang((l) => translations[l].hero.specialization),
    location: byLang((l) => translations[l].hero.location),
    status: byLang((l) => translations[l].hero.status),
    metrics: {
      experience: metric('experience'),
      repositories: metric('repositories'),
      enterpriseScale: metric('enterpriseScale'),
      languages: metric('languages'),
    },
  },
};
