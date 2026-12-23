import React from 'react';
import { useContent } from '../content/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { GraduationCap, Calendar, Languages, Award } from 'lucide-react';

export const EducationSection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const { education } = useContent();

  return (
    <section className="py-16 md:py-20 border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-1">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Base Acadêmica</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            {t.education.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
            {t.education.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Degree 1: Post-Graduation */}
          {education.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  <span className="font-semibold text-sky-600 dark:text-sky-400">{item.institution}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {item.period}
                  </span>
                </div>

                <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">
                  {item.degree[language]}
                </h3>

                {item.description && (
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {item.description[language]}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center gap-1.5 text-xs font-mono text-zinc-500">
                <Award className="w-3.5 h-3.5 text-emerald-500" />
                <span>Certificado Reconhecido MEC</span>
              </div>
            </div>
          ))}

          {/* Languages card */}
          <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-zinc-100 dark:border-zinc-800 font-bold text-base text-zinc-900 dark:text-zinc-100">
                <Languages className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>{t.education.languagesTitle}</span>
              </div>

              <div className="space-y-3 pt-1">
                <div className="p-3 rounded-lg border border-zinc-100 dark:border-zinc-800/80 bg-zinc-50 dark:bg-zinc-950/60 flex items-center justify-between">
                  <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
                    <span>🇧🇷</span> Português
                  </span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                    Nativo
                  </span>
                </div>

                <div className="p-3 rounded-lg border border-zinc-100 dark:border-zinc-800/80 bg-zinc-50 dark:bg-zinc-950/60 flex items-center justify-between">
                  <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
                    <span>🇺🇸</span> English (Inglês)
                  </span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
                    Proficiência Plena
                  </span>
                </div>
              </div>
            </div>

            <div className="text-[11px] font-mono text-zinc-400">
              Comunicação fluida para equipes distribuídas e remotas.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
