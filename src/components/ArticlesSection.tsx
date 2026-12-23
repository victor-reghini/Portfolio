import React, { useState } from 'react';
import type { Article } from '../types';
import { articles } from '../data/articles';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { Carousel } from './Carousel';
import { BookOpen, Clock, Calendar, ArrowRight, Sparkles, FileText, PlusCircle } from 'lucide-react';

interface ArticlesSectionProps {
  onSelectArticle: (article: Article) => void;
  isStandalonePage?: boolean;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({ onSelectArticle, isStandalonePage = false }) => {
  const { language } = useLanguage();
  const t = translations[language];

  const [selectedTag, setSelectedTag] = useState<string>('all');

  // Collect all unique tags
  const allTags = Array.from(new Set(articles.flatMap((a) => a.tags)));

  const filteredArticles = articles.filter((article) => {
    if (selectedTag === 'all') return true;
    return article.tags.includes(selectedTag);
  });

  return (
    <section id="artigos" className={`py-16 md:py-24 border-b border-zinc-200 dark:border-zinc-800/80 ${isStandalonePage ? 'min-h-[80vh]' : ''}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Publicações & Ensaios Técnicos</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
              {t.articles.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
              {t.articles.sectionSubtitle}
            </p>
          </div>

          {/* Publishing instructions pill */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 text-xs font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-50/50 dark:bg-zinc-900/50">
            <PlusCircle className="w-4 h-4 text-emerald-500" />
            <span>Adicione novos artigos em: <code className="text-sky-600 dark:text-sky-400">src/data/articles.ts</code></span>
          </div>
        </div>

        {/* Tag Filters */}
        <div className="flex flex-wrap gap-2 mb-8 pb-2">
          <button
            onClick={() => setSelectedTag('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
              selectedTag === 'all'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold'
                : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
            }`}
          >
            {t.articles.filterAll}
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                selectedTag === tag
                  ? 'bg-sky-600 text-white font-semibold'
                  : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>

        {/* Articles: carrossel na home; grade completa na página de artigos */}
        {isStandalonePage ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => onSelectArticle(article)}
              className="group flex flex-col justify-between w-full p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
            >
              <div className="space-y-4">
                {/* Meta */}
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {article.publishedAt}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTimeMinutes} {t.articles.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  {article.title[language]}
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal line-clamp-3">
                  {article.summary[language]}
                </p>
              </div>

              {/* Tags & Read Action */}
              <div className="pt-6 mt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {article.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="text-xs font-semibold text-sky-600 dark:text-sky-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>{t.articles.readArticle}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          ))}
          </div>
        ) : (
          <Carousel
            resetKey={selectedTag}
            label={t.articles.carouselLabel}
            previousLabel={t.articles.carouselPrevious}
            nextLabel={t.articles.carouselNext}
          >
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => onSelectArticle(article)}
              className="group flex flex-col justify-between w-full p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
            >
              <div className="space-y-4">
                {/* Meta */}
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {article.publishedAt}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTimeMinutes} {t.articles.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  {article.title[language]}
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal line-clamp-3">
                  {article.summary[language]}
                </p>
              </div>

              {/* Tags & Read Action */}
              <div className="pt-6 mt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {article.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="text-xs font-semibold text-sky-600 dark:text-sky-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>{t.articles.readArticle}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          ))}
          </Carousel>
        )}
      </div>
    </section>
  );
};
