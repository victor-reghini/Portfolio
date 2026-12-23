import type { PortfolioContent } from '../types';
import { projects } from '../data/projects';
import { articles } from '../data/articles';
import { experiences, education, skillCategories } from '../data/experience';
import { defaultProfile } from '../data/profile';

const withOrder = <T extends { order?: number }>(items: T[]): T[] =>
  items.map((item, i) => ({ ...item, order: item.order ?? (i + 1) * 10 }));

/** Conteúdo embutido no código: serve de fallback e de "seed" para importar ao Firestore. */
export const staticContent: PortfolioContent = {
  projects: withOrder(projects),
  articles,
  experiences: withOrder(experiences),
  education: withOrder(education),
  skillCategories: withOrder(skillCategories.map((c, i) => ({ ...c, id: c.id ?? `cat-${i + 1}` }))),
  profile: defaultProfile,
};
