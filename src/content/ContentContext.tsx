import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { PortfolioContent } from '../types';
import { staticContent } from './static';
import { fillLanguages } from '../lib/i18n';
import { collections, profileFields, withDefaults } from './schema';
import { isFirebaseConfigured } from '../lib/firebase';
import { loadRemoteContent, type RemoteContent } from './repository';

const CACHE_KEY = 'portfolio_content_cache_v1';

const byOrder = <T extends { order?: number }>(items: T[]): T[] =>
  [...items].sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER));

/** Junta o que veio do Firestore com o conteúdo embutido (coleção vazia no Firestore = usa o embutido). */
export function mergeContent(remote: RemoteContent | null): PortfolioContent {
  const base = staticContent;
  const norm = <T,>(key: keyof typeof collections, items: T[]): T[] => items.map((i) => withDefaults(collections[key].fields, i));
  if (!remote) return fillLanguages(base);
  const merged: PortfolioContent = {
    projects: byOrder(remote.projects ? norm('projects', remote.projects) : base.projects),
    articles: [...(remote.articles ? norm('articles', remote.articles) : base.articles)].sort((a, b) =>
      String(b.publishedAt).localeCompare(String(a.publishedAt)),
    ),
    experiences: byOrder(remote.experiences ? norm('experiences', remote.experiences) : base.experiences),
    education: byOrder(remote.education ? norm('education', remote.education) : base.education),
    skillCategories: byOrder(remote.skillCategories ? norm('skillCategories', remote.skillCategories) : base.skillCategories),
    profile: remote.profile ? withDefaults(profileFields, { ...base.profile, ...remote.profile, hero: { ...base.profile.hero, ...remote.profile.hero } }) : base.profile,
  };
  return fillLanguages(merged);
}

function readCache(): RemoteContent | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as RemoteContent) : null;
  } catch {
    return null;
  }
}

interface ContentState {
  content: PortfolioContent;
  /** true enquanto busca a primeira versão remota (sem cache). */
  loading: boolean;
  /** Recarrega do Firestore (usado pelo painel após salvar). */
  reload: () => Promise<void>;
}

const ContentContext = createContext<ContentState | null>(null);

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [remote, setRemote] = useState<RemoteContent | null>(() => (isFirebaseConfigured ? readCache() : null));
  const [loading, setLoading] = useState(isFirebaseConfigured && !remote);

  const reload = async () => {
    if (!isFirebaseConfigured) return;
    try {
      const data = await loadRemoteContent();
      setRemote(data);
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(data));
      } catch {
        /* cache é opcional */
      }
    } catch (err) {
      console.warn('Não foi possível carregar o conteúdo do Firestore; usando o conteúdo embutido.', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const content = useMemo(() => mergeContent(remote), [remote]);
  const value = useMemo(() => ({ content, loading, reload }), [content, loading]);
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
};

export function useContent(): PortfolioContent {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent deve ser usado dentro de ContentProvider');
  return ctx.content;
}

export function useContentState(): ContentState {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContentState deve ser usado dentro de ContentProvider');
  return ctx;
}
