import React from 'react';
import { useContent } from '../content/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const { experiences } = useContent();

  return (
    <section id="experiencia" className="py-16 md:py-24 border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-1">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Histórico de Atuação</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            {t.experience.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
            {t.experience.sectionSubtitle}
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-8 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-zinc-200 dark:before:bg-zinc-800">
          {experiences.map((item, idx) => (
            <div key={item.id} className="relative pl-10 group">
              {/* Timeline marker */}
              <div className="absolute left-2 top-2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-white dark:border-zinc-950 bg-sky-600 dark:bg-sky-400 group-hover:scale-125 transition-transform"></div>

              {/* Card Container */}
              <div className="p-6 sm:p-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-sm transition-all duration-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-zinc-100 dark:border-zinc-800">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
                      {item.role[language]}
                    </h3>
                    <div className="text-sm font-semibold text-sky-600 dark:text-sky-400">
                      {item.company}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/60">
                      <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                      {item.period[language]}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                      {item.location}
                    </span>
                  </div>
                </div>

                {/* Bullets List */}
                <div className="py-4 space-y-2.5">
                  <div className="text-xs font-mono uppercase text-zinc-400 tracking-wider">
                    {t.experience.responsibilitiesTitle}:
                  </div>
                  <ul className="space-y-2">
                    {item.bullets[language].map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Badges */}
                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
