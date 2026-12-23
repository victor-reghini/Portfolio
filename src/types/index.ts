export type Language = 'pt' | 'en' | 'es' | 'it' | 'fr';

export interface ProjectScreenshot {
  src: string;
  caption: Record<Language, string>;
}

export interface Project {
  /** Posição de exibição (menor primeiro). Definida pelo painel admin. */
  order?: number;
  id: string;
  title: string;
  tagline: Record<Language, string>;
  category: 'fullstack' | 'backend' | 'data-tools';
  image: string;
  featured?: boolean;
  githubUrl?: string;
  liveUrl?: string;
  technologies: string[];
  context: Record<Language, string>;
  targetAudience: Record<Language, string>;
  engineeringHighlights: Record<Language, string[]>;
  architectureDescription?: Record<Language, string>;
  screenshots?: ProjectScreenshot[];
  updatedAt?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  publishedAt: string;
  readTimeMinutes: number;
  tags: string[];
  content: Record<Language, {
    introduction: string;
    sections: {
      heading: string;
      body: string;
      codeBlock?: {
        language: string;
        code: string;
      };
    }[];
    conclusion: string;
    keyTakeaways: string[];
  }>;
}

export interface ExperienceItem {
  /** Posição de exibição (menor primeiro). Definida pelo painel admin. */
  order?: number;
  id: string;
  company: string;
  role: Record<Language, string>;
  period: Record<Language, string>;
  location: string;
  summary?: Record<Language, string>;
  bullets: Record<Language, string[]>;
  technologies: string[];
}

export interface EducationItem {
  /** Posição de exibição (menor primeiro). Definida pelo painel admin. */
  order?: number;
  id: string;
  institution: string;
  degree: Record<Language, string>;
  period: string;
  description?: Record<Language, string>;
}

export interface SkillCategory {
  id?: string;
  order?: number;
  title: Record<Language, string>;
  skills: {
    name: string;
    level?: string;
    highlight?: boolean;
  }[];
}

export interface HeroMetric {
  value: Record<Language, string>;
  label: Record<Language, string>;
}

/** Dados pessoais exibidos na abertura, no contato e no rodapé. */
export interface Profile {
  email: string;
  phone: string;
  whatsappNumber: string;
  whatsappMessage: Record<Language, string>;
  githubUser: string;
  linkedinUrl: string;
  hero: {
    greeting: Record<Language, string>;
    title: Record<Language, string>;
    subtitle: Record<Language, string>;
    specialization: Record<Language, string>;
    location: Record<Language, string>;
    status: Record<Language, string>;
    metrics: {
      experience: HeroMetric;
      repositories: HeroMetric;
      enterpriseScale: HeroMetric;
      languages: HeroMetric;
    };
  };
}

export interface PortfolioContent {
  projects: Project[];
  articles: Article[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  skillCategories: SkillCategory[];
  profile: Profile;
}
