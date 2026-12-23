import React, { useDeferredValue, useMemo } from 'react';
import type { Article, Language } from '../types';
import { articleFields, prune, withDefaults } from '../content/schema';
import { fillLanguages, LANGUAGE_NAMES } from '../lib/i18n';
import { ArticleView } from '../components/ArticleView';

type Obj = Record<string, any>;

/**
 * Transforma o rascunho do formulário no que o site realmente exibiria:
 * mesmas regras de gravação (prune) e de leitura (idiomas em branco herdam o português).
 */
export function draftToArticle(draft: Obj): Article {
  return fillLanguages(prune(withDefaults(articleFields, draft))) as unknown as Article;
}

/** Quais coleções têm pré-visualização (as demais seguem só com o formulário). */
export const hasPreview = (collection: string): boolean => collection === 'articles';

export const ArticlePreview: React.FC<{ draft: Obj; lang: Language }> = ({ draft, lang }) => {
  const deferred = useDeferredValue(draft);
  const article = useMemo(() => draftToArticle(deferred), [deferred]);
  return <ArticleView article={article} language={lang} />;
};

/** Painel da direita: acompanha o rascunho em tempo real, sem precisar salvar. */
export const PreviewPane: React.FC<{ collection: string; draft: Obj; lang: Language }> = ({ collection, draft, lang }) => (
  <aside
    aria-label="Pré-visualização"
    className="xl:sticky xl:top-4 self-start rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden"
  >
    <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs">
      <span className="font-semibold">Pré-visualização ao vivo</span>
      <span className="font-mono text-zinc-500">{LANGUAGE_NAMES[lang]} · como aparece no site</span>
    </div>
    <div className="xl:max-h-[calc(100vh-7rem)] overflow-y-auto">
      {collection === 'articles' && <ArticlePreview draft={draft} lang={lang} />}
    </div>
  </aside>
);
