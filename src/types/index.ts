export type Language = 'pt' | 'en' | 'es' | 'it' | 'fr';

export interface ProjectScreenshot {
  src: string;
  caption: Record<Language, string>;
}

export interface Project {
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
  id: string;
  institution: string;
  degree: Record<Language, string>;
  period: string;
  description?: Record<Language, string>;
}

export interface SkillCategory {
  title: Record<Language, string>;
  skills: {
    name: string;
    level?: string;
    highlight?: boolean;
  }[];
}
