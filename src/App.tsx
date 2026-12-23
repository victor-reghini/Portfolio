import React, { Suspense, lazy, useEffect, useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { ContentProvider } from './content/ContentContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { ArticlesSection } from './components/ArticlesSection';
import { ArticleModal } from './components/ArticleModal';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { Project, Article } from './types';
import { translations } from './data/translations';
import { ArrowLeft, BookOpen } from 'lucide-react';

const MainLayout: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const [currentView, setCurrentView] = useState<'portfolio' | 'articles'>('portfolio');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const scrollToProjects = () => {
    setCurrentView('portfolio');
    setTimeout(() => {
      document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const scrollToContact = () => {
    setCurrentView('portfolio');
    setTimeout(() => {
      document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
      <Header currentView={currentView} setCurrentView={setCurrentView} />

      <main className="flex-1">
        {currentView === 'portfolio' ? (
          <>
            <Hero
              onExploreProjects={scrollToProjects}
              onOpenArticles={() => {
                setCurrentView('articles');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onContact={scrollToContact}
            />
            <ProjectsSection onSelectProject={setSelectedProject} />
            
            {/* Inline Articles Highlight on Main Page */}
            <ArticlesSection onSelectArticle={setSelectedArticle} />
            
            <ExperienceSection />
            <SkillsSection />
            <EducationSection />
            <ContactSection />
          </>
        ) : (
          /* Dedicated Standalone Articles Tab / View */
          <div>
            <div className="border-b border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 py-4">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
                <button
                  onClick={() => {
                    setCurrentView('portfolio');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.articles.backToArticles.replace('Artigos', t.nav.overview)}</span>
                </button>

                <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                  <BookOpen className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <span>victor-reghini/artigos</span>
                </div>
              </div>
            </div>

            <ArticlesSection onSelectArticle={setSelectedArticle} isStandalonePage={true} />
            <ContactSection />
          </div>
        )}
      </main>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Article Reader Modal */}
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      <Footer />
    </div>
  );
};

// O painel é carregado sob demanda: visitantes do site público não baixam esse código.
const AdminApp = lazy(() => import('./admin/AdminApp'));

const isAdminRoute = () => window.location.hash.startsWith('#/admin');

export default function App() {
  const [admin, setAdmin] = useState(isAdminRoute());
  useEffect(() => {
    const onHash = () => setAdmin(isAdminRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <ContentProvider>
          {admin ? (
            <Suspense fallback={<div className="p-8 text-sm text-zinc-500">Carregando painel…</div>}>
              <AdminApp />
            </Suspense>
          ) : (
            <MainLayout />
          )}
        </ContentProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
