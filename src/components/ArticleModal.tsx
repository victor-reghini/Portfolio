import React, { useState } from 'react';
import type { Article } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { X, Clock, Calendar, Check, Copy, Share2, BookOpen, CheckCircle2 } from 'lucide-react';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  const { language } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [codeCopiedIndex, setCodeCopiedIndex] = useState<number | null>(null);

  if (!article) return null;

  const t = translations[language];
  const articleContent = article.content[language];

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCodeCopiedIndex(index);
    setTimeout(() => setCodeCopiedIndex(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl z-10 text-zinc-900 dark:text-zinc-100">
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
            <BookOpen className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span>artigos/{article.slug}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-mono text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? t.articles.copied : t.articles.shareArticle}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label={t.projects.modalClose}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Article Body */}
        <div className="p-6 sm:p-10 max-w-3xl mx-auto space-y-8">
          {/* Metadata */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-500 dark:text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {article.publishedAt}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {article.readTimeMinutes} {t.articles.readTime}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
              {article.title[language]}
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 font-normal leading-relaxed border-l-2 border-sky-500 pl-4 py-1 italic bg-sky-50/40 dark:bg-sky-950/20 rounded-r-lg">
              {article.summary[language]}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700/60"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <hr className="border-zinc-200 dark:border-zinc-800" />

          {/* Introduction */}
          <div className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
            <p>{articleContent.introduction}</p>
          </div>

          {/* Core Sections */}
          <div className="space-y-8">
            {articleContent.sections.map((section, idx) => (
              <div key={idx} className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {section.heading}
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {section.body}
                </p>

                {section.codeBlock && (
                  <div className="mt-4 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 shadow-md">
                    <div className="px-4 py-2 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-400">
                      <span>{section.codeBlock.language.toUpperCase()}</span>
                      <button
                        onClick={() => handleCopyCode(section.codeBlock!.code, idx)}
                        className="flex items-center gap-1 hover:text-zinc-200 transition-colors"
                      >
                        {codeCopiedIndex === idx ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed text-zinc-200">
                      <code>{section.codeBlock.code}</code>
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Key Takeaways */}
          <div className="p-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-950/20 space-y-4">
            <h3 className="font-bold text-sm sm:text-base text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>{t.articles.keyTakeawaysTitle}</span>
            </h3>

            <div className="space-y-2">
              {articleContent.keyTakeaways.map((takeaway, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span>{takeaway}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Conclusion */}
          <div className="space-y-3 pt-2">
            <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100">
              {t.articles.conclusionTitle}
            </h3>
            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {articleContent.conclusion}
            </p>
          </div>

          {/* Author Footer Card */}
          <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex items-center gap-4">
            <img
              src="./images/avatar.jpg"
              alt="Victor Hugo Silva"
              className="w-12 h-12 rounded-full object-cover border border-zinc-200 dark:border-zinc-800"
            />
            <div>
              <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                Victor Hugo Silva
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                Desenvolvedor Java FullStack • UEM & AnyMarket
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
