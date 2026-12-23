import React, { useState } from 'react';
import type { Project } from '../types';
import { useContent } from '../content/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { ExternalLink, Info, Layers, Users, Sparkles, Calendar } from 'lucide-react';
import { GithubIcon } from './Icons';
import { Carousel } from './Carousel';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const { language } = useLanguage();
  const t = translations[language];

  const [filter, setFilter] = useState<'all' | 'fullstack' | 'backend' | 'data-tools'>('all');

  const { projects } = useContent();
  const filteredProjects = projects.filter((project) => {
    if (filter === 'all') return true;
    return project.category === filter;
  });

  return (
    <section id="projetos" className="py-16 md:py-24 border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Portfólio de Engenharia</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
              {t.projects.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
              {t.projects.sectionSubtitle}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 text-xs font-medium">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                filter === 'all'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              {t.projects.filterAll}
            </button>
            <button
              onClick={() => setFilter('backend')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                filter === 'backend'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              {t.projects.filterBackend}
            </button>
            <button
              onClick={() => setFilter('fullstack')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                filter === 'fullstack'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              {t.projects.filterFullstack}
            </button>
            <button
              onClick={() => setFilter('data-tools')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                filter === 'data-tools'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              {t.projects.filterDataTools}
            </button>
          </div>
        </div>

        {/* Projects carousel */}
        <Carousel
          resetKey={filter}
          label={t.projects.carouselLabel}
          previousLabel={t.projects.carouselPrevious}
          nextLabel={t.projects.carouselNext}
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200"
            >
              {/* Card Browser Window Header */}
              <div className="px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></div>
                  <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 ml-1 truncate max-w-[200px] sm:max-w-xs">
                    github.com/victor-reghini/{project.id}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {project.featured && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 border border-amber-300 dark:border-amber-800">
                      {t.projects.badgeFeatured}
                    </span>
                  )}
                  {project.updatedAt && (
                    <span className="text-[10px] font-mono text-zinc-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {project.updatedAt}
                    </span>
                  )}
                </div>
              </div>

              {/* Real Project Print Image */}
              <div
                onClick={() => onSelectProject(project)}
                className="relative aspect-video w-full overflow-hidden bg-zinc-950 cursor-pointer group/img"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover/img:scale-[1.02]"
                  loading="lazy"
                />
                {project.screenshots && project.screenshots.length > 1 && (
                  <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md text-[10px] font-mono bg-zinc-900/85 text-zinc-100 border border-zinc-700 backdrop-blur-sm">
                    {project.screenshots.length} {t.projects.screenshotsCount}
                  </span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-xs font-mono text-white bg-zinc-900/90 backdrop-blur-sm px-3 py-1.5 rounded-md border border-zinc-700 flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-sky-400" />
                    <span>Clique para ver detalhes arquiteturais</span>
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-1.5 leading-relaxed">
                    {project.tagline[language]}
                  </p>

                  {/* Context & Audience Box */}
                  <div className="mt-4 space-y-2.5">
                    <div className="p-3 rounded-lg border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-zinc-950/40 text-xs text-zinc-600 dark:text-zinc-300">
                      <div className="font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5 mb-1">
                        <Layers className="w-3.5 h-3.5 text-sky-500" />
                        <span>{t.projects.labelContext}:</span>
                      </div>
                      <p className="line-clamp-3 leading-relaxed">
                        {project.context[language]}
                      </p>
                    </div>

                    <div className="p-3 rounded-lg border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-zinc-950/40 text-xs text-zinc-600 dark:text-zinc-300">
                      <div className="font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5 mb-1">
                        <Users className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{t.projects.labelAudience}:</span>
                      </div>
                      <p className="line-clamp-2 leading-relaxed">
                        {project.targetAudience[language]}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tech Pills */}
                <div className="space-y-4 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-50 dark:bg-zinc-900 text-zinc-500 border border-zinc-200 dark:border-zinc-800">
                        +{project.technologies.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Actions Footer */}
                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-1 transition-colors"
                    >
                      <Info className="w-3.5 h-3.5" />
                      <span>{t.projects.buttonDetails}</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
                          title={t.projects.buttonViewCode}
                        >
                          <GithubIcon className="w-4 h-4" />
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium flex items-center gap-1.5 transition-colors shadow-sm"
                        >
                          <span>{t.projects.buttonViewDemo}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
};
