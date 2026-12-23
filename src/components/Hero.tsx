import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { useContent } from '../content/ContentContext';
import { ArrowDown, BookOpen, ExternalLink, Mail, MapPin, Terminal, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

interface HeroProps {
  onExploreProjects: () => void;
  onOpenArticles: () => void;
  onContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreProjects, onOpenArticles, onContact }) => {
  const { language } = useLanguage();
  const t = translations[language];
  const { profile } = useContent();
  const hero = profile.hero;
  const githubUrl = `https://github.com/${profile.githubUser}`;
  const linkedinPath = profile.linkedinUrl.replace(/^https?:\/\/(www\.)?linkedin\.com\//, '');

  return (
    <section className="relative pt-12 pb-16 md:pt-18 md:pb-22 border-b border-zinc-200 dark:border-zinc-800/80 overflow-hidden">
      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Status & Location Badges */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            {hero.status[language]}
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 text-zinc-600 dark:text-zinc-400">
            <MapPin className="w-3.5 h-3.5 text-zinc-400" />
            {hero.location[language]}
          </div>
        </div>

        {/* Hero Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div>
              <p className="text-sm font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-2">
                {hero.greeting[language]}
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.15]">
                {hero.title[language]}
              </h1>
            </div>

            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
              {hero.subtitle[language]}
            </p>

            <div className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/70 text-xs sm:text-sm font-mono text-zinc-700 dark:text-zinc-300 flex items-start gap-2.5">
              <Terminal className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
              <span>{hero.specialization[language]}</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onExploreProjects}
                className="px-5 py-2.5 rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900 font-medium text-sm hover:bg-zinc-800 dark:hover:bg-zinc-200 shadow-sm transition-all flex items-center gap-2"
              >
                <span>{t.hero.ctaProjects}</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenArticles}
                className="px-4 py-2.5 rounded-lg border border-sky-300 dark:border-sky-800/80 bg-sky-50/60 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 font-medium text-sm hover:bg-sky-100/80 dark:hover:bg-sky-900/40 transition-colors flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>{t.hero.ctaArticles}</span>
              </button>

              <button
                onClick={onContact}
                className="px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 font-medium text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                {t.hero.ctaContact}
              </button>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4 pt-1 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>github/{profile.githubUser}</span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>{linkedinPath}</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{profile.email}</span>
              </a>
            </div>
          </div>

          {/* Profile Card / Avatar Column */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-64 sm:w-72 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm">
              <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 mb-4 border border-zinc-200 dark:border-zinc-800">
                <img
                  src="./images/avatar.jpg"
                  alt="Victor Hugo Silva"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-zinc-900/80 backdrop-blur-sm text-[10px] font-mono text-zinc-200 border border-zinc-700/50">
                  @{profile.githubUser}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Victor Hugo Silva
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                  UEM • Analista de Sistemas
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                  Ex-ANYMARKET FullStack Dev
                </div>

                <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                  <span>{hero.location[language].split(' — ')[0]}</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium">FullStack Java</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-900/40">
            <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-zinc-50 font-mono">
              {hero.metrics.experience.value[language]}
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              {hero.metrics.experience.label[language]}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-900/40">
            <div className="text-2xl sm:text-3xl font-extrabold text-sky-600 dark:text-sky-400 font-mono">
              {hero.metrics.repositories.value[language]}
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              {hero.metrics.repositories.label[language]}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-900/40">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono text-ellipsis overflow-hidden whitespace-nowrap">
              {hero.metrics.enterpriseScale.value[language]}
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              {hero.metrics.enterpriseScale.label[language]}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-900/40">
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400 font-mono">
              {hero.metrics.languages.value[language]}
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              {hero.metrics.languages.label[language]}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
