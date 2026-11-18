import React from 'react';
import type { Project } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { X, ExternalLink, CheckCircle2, Users, Layers, Calendar, Cpu } from 'lucide-react';
import { GithubIcon } from './Icons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { language } = useLanguage();
  if (!project) return null;

  const t = translations[language];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl z-10 text-zinc-900 dark:text-zinc-100">
        {/* Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 ml-2">
              {project.id} • {t.projects.architectureOverview}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            aria-label={t.projects.modalClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Title & Tagline */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                {project.category.toUpperCase()}
              </span>
              {project.updatedAt && (
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {project.updatedAt}
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 mt-1">
              {project.tagline[language]}
            </p>
          </div>

          {/* Screenshot Print Display */}
          <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-950 shadow-inner">
            <div className="px-4 py-2 bg-zinc-900 border-b border-zinc-800 flex items-center gap-2 text-xs font-mono text-zinc-400">
              <span className="text-emerald-400 font-bold">●</span>
              <span>print_da_aplicacao_{project.id}.png</span>
            </div>
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-auto object-contain max-h-[500px]"
            />
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-medium text-xs sm:text-sm inline-flex items-center gap-2 transition-colors shadow-sm"
              >
                <span>{t.projects.buttonViewDemo}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 font-medium text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 inline-flex items-center gap-2 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>{t.projects.buttonViewCode}</span>
              </a>
            )}
          </div>

          {/* Context & Target Audience Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                <Layers className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>{t.projects.labelContext}</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {project.context[language]}
              </p>
            </div>

            <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{t.projects.labelAudience}</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {project.targetAudience[language]}
              </p>
            </div>
          </div>

          {/* Engineering Highlights */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-semibold text-sm text-zinc-900 dark:text-zinc-100">
              <Cpu className="w-4 h-4 text-amber-500" />
              <span>{t.projects.labelHighlights}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.engineeringHighlights[language].map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2.5 p-3 rounded-lg border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900 text-xs text-zinc-700 dark:text-zinc-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="leading-snug">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800/80">
            <div className="text-xs font-mono uppercase text-zinc-500 dark:text-zinc-400">
              Stack Tecnológica
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700/60"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
