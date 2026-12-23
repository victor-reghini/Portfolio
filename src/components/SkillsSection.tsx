import React from 'react';
import { useContent } from '../content/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { Code2, Server, Database, Cloud, Terminal } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const { skillCategories } = useContent();

  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Server className="w-4 h-4 text-sky-600 dark:text-sky-400" />;
      case 1:
        return <Database className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 2:
        return <Code2 className="w-4 h-4 text-amber-500" />;
      default:
        return <Cloud className="w-4 h-4 text-purple-500" />;
    }
  };

  return (
    <section id="habilidades" className="py-16 md:py-24 border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-1">
            <Terminal className="w-3.5 h-3.5" />
            <span>Domínio Técnico</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            {t.skills.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
            {t.skills.sectionSubtitle}
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm space-y-4"
            >
              <div className="flex items-center gap-2.5 pb-3 border-b border-zinc-100 dark:border-zinc-800">
                {getCategoryIcon(idx)}
                <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">
                  {category.title[language]}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                      skill.highlight
                        ? 'bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900 font-semibold shadow-xs'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700/60'
                    }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
