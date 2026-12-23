import type { Language } from '../types';

export const translations: Record<Language, {
  nav: {
    overview: string;
    projects: string;
    articles: string;
    experience: string;
    skills: string;
    contact: string;
    viewArticles: string;
    downloadResume: string;
  };
  hero: {
    greeting: string;
    title: string;
    subtitle: string;
    specialization: string;
    location: string;
    status: string;
    ctaProjects: string;
    ctaArticles: string;
    ctaContact: string;
    metrics: {
      experience: { value: string; label: string };
      repositories: { value: string; label: string };
      enterpriseScale: { value: string; label: string };
      languages: { value: string; label: string };
    };
  };
  projects: {
    carouselLabel: string;
    carouselPrevious: string;
    carouselNext: string;
    sectionTitle: string;
    sectionSubtitle: string;
    filterAll: string;
    filterFullstack: string;
    filterBackend: string;
    filterDataTools: string;
    badgeLatest: string;
    badgeFeatured: string;
    labelContext: string;
    labelAudience: string;
    labelHighlights: string;
    buttonViewDemo: string;
    buttonViewCode: string;
    buttonDetails: string;
    modalClose: string;
    architectureOverview: string;
    keySolutions: string;
    labelTechnical: string;
    labelGallery: string;
    screenshotsCount: string;
  };
  articles: {
    carouselLabel: string;
    carouselPrevious: string;
    carouselNext: string;
    sectionTitle: string;
    sectionSubtitle: string;
    filterAll: string;
    readTime: string;
    publishedOn: string;
    readArticle: string;
    backToArticles: string;
    keyTakeawaysTitle: string;
    conclusionTitle: string;
    shareArticle: string;
    copied: string;
  };
  experience: {
    sectionTitle: string;
    sectionSubtitle: string;
    present: string;
    responsibilitiesTitle: string;
  };
  education: {
    sectionTitle: string;
    sectionSubtitle: string;
    languagesTitle: string;
  };
  skills: {
    sectionTitle: string;
    sectionSubtitle: string;
    backend: string;
    frontend: string;
    databaseMessaging: string;
    devopsCloud: string;
    testingObservability: string;
  };
  contact: {
    sectionTitle: string;
    sectionSubtitle: string;
    directContact: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    socialLabel: string;
    copyEmail: string;
    copied: string;
    sendEmail: string;
    openWhatsapp: string;
  };
  footer: {
    rights: string;
    builtWith: string;
    sourceCode: string;
  };
}> = {
  pt: {
    nav: {
      overview: 'Visão Geral',
      projects: 'Projetos',
      articles: 'Artigos & Ensaios',
      experience: 'Experiência',
      skills: 'Habilidades',
      contact: 'Contato',
      viewArticles: 'Aba de Artigos',
      downloadResume: 'Currículo (PDF)',
    },
    hero: {
      greeting: 'Olá, sou Victor Hugo Silva',
      title: 'Desenvolvedor Java FullStack',
      subtitle: 'Mais de 5 anos de experiência projetando microsserviços de alto desempenho, arquiteturas corporativas orientadas a eventos e interfaces web modernas.',
      specialization: 'Especialista em Java 21 LTS, Spring Boot, PostgreSQL RLS, Apache Kafka, Redis, Docker/K8s e ecossistema React/Next.js.',
      location: 'Maringá, PR — Brasil',
      status: 'Disponível para novos desafios e projetos de alta escala',
      ctaProjects: 'Explorar Projetos',
      ctaArticles: 'Ler Artigos Técnicos',
      ctaContact: 'Entrar em Contato',
      metrics: {
        experience: { value: '5+ anos', label: 'Engenharia de Software' },
        repositories: { value: '33+', label: 'Repositórios no GitHub' },
        enterpriseScale: { value: 'UEM & AnyMarket', label: 'Sistemas Críticos' },
        languages: { value: '2 Idiomas', label: 'Português e Inglês' },
      },
    },
    projects: {
      carouselLabel: 'Carrossel de projetos',
      carouselPrevious: 'Anterior',
      carouselNext: 'Próximo',
      sectionTitle: 'Projetos Recentes & Arquiteturas',
      sectionSubtitle: 'Soluções desenvolvidas a partir de problemas reais, com foco em resiliência, Clean Architecture, dados públicos e isolamento multi-tenant.',
      filterAll: 'Todos os Projetos',
      filterFullstack: 'Fullstack & Web',
      filterBackend: 'Backend & Java',
      filterDataTools: 'Dados & Ferramentas',
      badgeLatest: 'Mais Atual',
      badgeFeatured: 'Destaque',
      labelContext: 'Contexto & Problema',
      labelAudience: 'Público-Alvo',
      labelHighlights: 'Destaques de Engenharia',
      buttonViewDemo: 'Acessar Aplicação',
      buttonViewCode: 'Ver Código',
      buttonDetails: 'Detalhes Técnicos',
      modalClose: 'Fechar',
      architectureOverview: 'Visão Geral da Arquitetura',
      keySolutions: 'Principais Recursos & Resiliência',
      labelTechnical: 'Visão técnica',
      labelGallery: 'Galeria de telas',
      screenshotsCount: 'prints',
    },
    articles: {
      carouselLabel: 'Carrossel de artigos',
      carouselPrevious: 'Anterior',
      carouselNext: 'Próximo',
      sectionTitle: 'Artigos & Ensaios Técnicos',
      sectionSubtitle: 'Compartilhando aprendizados práticos sobre engenharia de software corporativa, arquitetura limpa, concorrência e bancos de dados.',
      filterAll: 'Todos os Tópicos',
      readTime: 'min de leitura',
      publishedOn: 'Publicado em',
      readArticle: 'Ler Artigo Completo',
      backToArticles: 'Voltar para Artigos',
      keyTakeawaysTitle: 'Principais Aprendizados & Conclusões',
      conclusionTitle: 'Considerações Finais',
      shareArticle: 'Compartilhar',
      copied: 'Link copiado!',
    },
    experience: {
      sectionTitle: 'Trajetória Profissional',
      sectionSubtitle: 'Atuação em modernização de sistemas legados, infraestrutura de alto tráfego em marketplaces e desenvolvimento web corporativo.',
      present: 'Presente',
      responsibilitiesTitle: 'Principais Entregas & Impacto',
    },
    education: {
      sectionTitle: 'Formação & Certificações',
      sectionSubtitle: 'Compromisso contínuo com especialização técnica em desenvolvimento de sistemas corporativos.',
      languagesTitle: 'Idiomas',
    },
    skills: {
      sectionTitle: 'Competências Técnicas',
      sectionSubtitle: 'Arsenal tecnológico consolidado em cenários reais de produção e sistemas distribuídos.',
      backend: 'Backend & Arquitetura',
      frontend: 'Frontend & Web',
      databaseMessaging: 'Bancos de Dados & Mensageria',
      devopsCloud: 'DevOps, Containers & Cloud',
      testingObservability: 'Testes, Métricas & Observabilidade',
    },
    contact: {
      sectionTitle: 'Vamos Conversar?',
      sectionSubtitle: 'Fique à vontade para entrar em contato para discutir oportunidades profissionais, arquitetura de software ou colaborações técnicas.',
      directContact: 'Canais Diretos',
      emailLabel: 'E-mail Profissional',
      phoneLabel: 'Telefone / WhatsApp',
      locationLabel: 'Localização',
      socialLabel: 'Redes Profissionais',
      copyEmail: 'Copiar e-mail',
      copied: 'Copiado para a área de transferência!',
      sendEmail: 'Enviar Mensagem',
      openWhatsapp: 'Conversar no WhatsApp',
    },
    footer: {
      rights: 'Todos os direitos reservados.',
      builtWith: 'Desenvolvido com React, TypeScript e Tailwind CSS.',
      sourceCode: 'Código no GitHub',
    },
  },
  en: {
    nav: {
      overview: 'Overview',
      projects: 'Projects',
      articles: 'Articles & Essays',
      experience: 'Experience',
      skills: 'Skills',
      contact: 'Contact',
      viewArticles: 'Articles Tab',
      downloadResume: 'Resume (PDF)',
    },
    hero: {
      greeting: "Hello, I'm Victor Hugo Silva",
      title: 'Java FullStack Developer',
      subtitle: 'Over 5 years of experience engineering high-throughput microservices, event-driven enterprise architectures, and modern web interfaces.',
      specialization: 'Specialized in Java 21 LTS, Spring Boot, PostgreSQL RLS, Apache Kafka, Redis, Docker/K8s, and the React/Next.js ecosystem.',
      location: 'Maringá, PR — Brazil',
      status: 'Open for new opportunities and high-scale software challenges',
      ctaProjects: 'Explore Projects',
      ctaArticles: 'Read Technical Articles',
      ctaContact: 'Get in Touch',
      metrics: {
        experience: { value: '5+ years', label: 'Software Engineering' },
        repositories: { value: '33+', label: 'GitHub Repositories' },
        enterpriseScale: { value: 'UEM & AnyMarket', label: 'Critical Systems' },
        languages: { value: '2 Languages', label: 'Portuguese and English' },
      },
    },
    projects: {
      carouselLabel: 'Projects carousel',
      carouselPrevious: 'Previous',
      carouselNext: 'Next',
      sectionTitle: 'Recent Projects & Architecture',
      sectionSubtitle: 'Real-world software solutions focused on resilience, Clean Architecture, open data analysis, and multi-tenant isolation.',
      filterAll: 'All Projects',
      filterFullstack: 'Fullstack & Web',
      filterBackend: 'Backend & Java',
      filterDataTools: 'Data & Utilities',
      badgeLatest: 'Latest',
      badgeFeatured: 'Featured',
      labelContext: 'Context & Problem',
      labelAudience: 'Target Audience',
      labelHighlights: 'Engineering Highlights',
      buttonViewDemo: 'Live Demo',
      buttonViewCode: 'Source Code',
      buttonDetails: 'Technical Details',
      modalClose: 'Close',
      architectureOverview: 'Architecture Overview',
      keySolutions: 'Core Capabilities & Resilience',
      labelTechnical: 'Technical overview',
      labelGallery: 'Screenshot gallery',
      screenshotsCount: 'screenshots',
    },
    articles: {
      carouselLabel: 'Articles carousel',
      carouselPrevious: 'Previous',
      carouselNext: 'Next',
      sectionTitle: 'Technical Articles & Essays',
      sectionSubtitle: 'Sharing hands-on learnings in enterprise software engineering, clean architecture, concurrency, and database reliability.',
      filterAll: 'All Topics',
      readTime: 'min read',
      publishedOn: 'Published on',
      readArticle: 'Read Full Article',
      backToArticles: 'Back to Articles',
      keyTakeawaysTitle: 'Key Takeaways & Architecture Principles',
      conclusionTitle: 'Final Thoughts',
      shareArticle: 'Share',
      copied: 'Link copied to clipboard!',
    },
    experience: {
      sectionTitle: 'Professional Journey',
      sectionSubtitle: 'Legacy monolith modernization, high-traffic marketplace infrastructure, and enterprise web applications.',
      present: 'Present',
      responsibilitiesTitle: 'Key Deliverables & Technical Impact',
    },
    education: {
      sectionTitle: 'Education & Certifications',
      sectionSubtitle: 'Continuous commitment to advanced software engineering and distributed systems specialization.',
      languagesTitle: 'Languages',
    },
    skills: {
      sectionTitle: 'Technical Capabilities',
      sectionSubtitle: 'Battle-tested tech stack proven in demanding production environments.',
      backend: 'Backend & Architecture',
      frontend: 'Frontend & Web',
      databaseMessaging: 'Databases & Messaging',
      devopsCloud: 'DevOps, Containers & Cloud',
      testingObservability: 'Testing, Metrics & Observability',
    },
    contact: {
      sectionTitle: "Let's Connect",
      sectionSubtitle: 'Feel free to reach out to discuss engineering opportunities, system design, or technical collaborations.',
      directContact: 'Direct Channels',
      emailLabel: 'Professional Email',
      phoneLabel: 'Phone / WhatsApp',
      locationLabel: 'Location',
      socialLabel: 'Professional Networks',
      copyEmail: 'Copy Email',
      copied: 'Copied to clipboard!',
      sendEmail: 'Send Message',
      openWhatsapp: 'Chat on WhatsApp',
    },
    footer: {
      rights: 'All rights reserved.',
      builtWith: 'Built with React, TypeScript, and Tailwind CSS.',
      sourceCode: 'Source on GitHub',
    },
  },
  es: {
    nav: {
      overview: 'Visión General',
      projects: 'Proyectos',
      articles: 'Artículos y Ensayos',
      experience: 'Experiencia',
      skills: 'Habilidades',
      contact: 'Contacto',
      viewArticles: 'Pestaña de Artículos',
      downloadResume: 'Currículum (PDF)',
    },
    hero: {
      greeting: 'Hola, soy Victor Hugo Silva',
      title: 'Desarrollador Java FullStack',
      subtitle: 'Más de 5 años de experiencia diseñando microservicios de alto rendimiento, arquitecturas empresariales basadas en eventos e interfaces web modernas.',
      specialization: 'Especialista en Java 21 LTS, Spring Boot, PostgreSQL RLS, Apache Kafka, Redis, Docker/K8s y ecosistema React/Next.js.',
      location: 'Maringá, PR — Brasil',
      status: 'Disponible para nuevos desafíos y proyectos de gran escala',
      ctaProjects: 'Explorar Proyectos',
      ctaArticles: 'Leer Artículos Técnicos',
      ctaContact: 'Contactar',
      metrics: {
        experience: { value: '5+ años', label: 'Ingeniería de Software' },
        repositories: { value: '33+', label: 'Repositorios en GitHub' },
        enterpriseScale: { value: 'UEM y AnyMarket', label: 'Sistemas Críticos' },
        languages: { value: '2 Idiomas', label: 'Portugués e inglés' },
      },
    },
    projects: {
      carouselLabel: 'Carrusel de proyectos',
      carouselPrevious: 'Anterior',
      carouselNext: 'Siguiente',
      sectionTitle: 'Proyectos Recientes y Arquitectura',
      sectionSubtitle: 'Soluciones creadas a partir de problemas reales, con foco en resiliencia, Clean Architecture, análisis de datos y multi-tenant.',
      filterAll: 'Todos los Proyectos',
      filterFullstack: 'Fullstack y Web',
      filterBackend: 'Backend y Java',
      filterDataTools: 'Datos y Utilidades',
      badgeLatest: 'Más Reciente',
      badgeFeatured: 'Destacado',
      labelContext: 'Contexto y Problema',
      labelAudience: 'Público Objetivo',
      labelHighlights: 'Aspectos Destacados de Ingeniería',
      buttonViewDemo: 'Ver Aplicación',
      buttonViewCode: 'Ver Código',
      buttonDetails: 'Detalles Técnicos',
      modalClose: 'Cerrar',
      architectureOverview: 'Visión General de la Arquitectura',
      keySolutions: 'Capacidades Clave y Resiliencia',
      labelTechnical: 'Visión técnica',
      labelGallery: 'Galería de pantallas',
      screenshotsCount: 'capturas',
    },
    articles: {
      carouselLabel: 'Carrusel de artículos',
      carouselPrevious: 'Anterior',
      carouselNext: 'Siguiente',
      sectionTitle: 'Artículos y Ensayos Técnicos',
      sectionSubtitle: 'Compartiendo aprendizajes prácticos sobre ingeniería de software corporativa, arquitectura limpia, concurrencia y bases de datos.',
      filterAll: 'Todos los Temas',
      readTime: 'min de lectura',
      publishedOn: 'Publicado el',
      readArticle: 'Leer Artículo Completo',
      backToArticles: 'Volver a Artículos',
      keyTakeawaysTitle: 'Puntos Clave y Principios',
      conclusionTitle: 'Consideraciones Finales',
      shareArticle: 'Compartir',
      copied: '¡Enlace copiado!',
    },
    experience: {
      sectionTitle: 'Trayectoria Profesional',
      sectionSubtitle: 'Modernización de sistemas monolíticos, infraestructura de alto tráfico en marketplaces y desarrollo web empresarial.',
      present: 'Presente',
      responsibilitiesTitle: 'Principales Entregas e Impacto',
    },
    education: {
      sectionTitle: 'Educación y Certificaciones',
      sectionSubtitle: 'Compromiso continuo con la especialización en ingeniería de software y sistemas distribuidos.',
      languagesTitle: 'Idiomas',
    },
    skills: {
      sectionTitle: 'Competencias Técnicas',
      sectionSubtitle: 'Tecnologías consolidadas en escenarios reales de producción y alta exigencia.',
      backend: 'Backend y Arquitectura',
      frontend: 'Frontend y Web',
      databaseMessaging: 'Bases de Datos y Mensajería',
      devopsCloud: 'DevOps, Contenedores y Cloud',
      testingObservability: 'Pruebas, Métricas y Observabilidad',
    },
    contact: {
      sectionTitle: '¿Hablamos?',
      sectionSubtitle: 'Ponte en contacto para conversar sobre oportunidades de ingeniería, diseño de sistemas o colaboraciones técnicas.',
      directContact: 'Canales Directos',
      emailLabel: 'Correo Electrónico',
      phoneLabel: 'Teléfono / WhatsApp',
      locationLabel: 'Ubicación',
      socialLabel: 'Redes Profesionales',
      copyEmail: 'Copiar correo',
      copied: '¡Copiado al portapapeles!',
      sendEmail: 'Enviar Mensaje',
      openWhatsapp: 'Abrir WhatsApp',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      builtWith: 'Creado con React, TypeScript y Tailwind CSS.',
      sourceCode: 'Código en GitHub',
    },
  },
  it: {
    nav: {
      overview: 'Panoramica',
      projects: 'Progetti',
      articles: 'Articoli e Saggi',
      experience: 'Esperienza',
      skills: 'Competenze',
      contact: 'Contatto',
      viewArticles: 'Scheda Articoli',
      downloadResume: 'Curriculum (PDF)',
    },
    hero: {
      greeting: 'Ciao, sono Victor Hugo Silva',
      title: 'Sviluppatore Java FullStack',
      subtitle: 'Oltre 5 anni di esperienza nella progettazione di microservizi ad alte prestazioni, architetture aziendali orientate agli eventi e moderne interfacce web.',
      specialization: 'Specializzato in Java 21 LTS, Spring Boot, PostgreSQL RLS, Apache Kafka, Redis, Docker/K8s ed ecosistema React/Next.js.',
      location: 'Maringá, PR — Brasile',
      status: 'Disponibile per nuove opportunità e progetti software su larga scala',
      ctaProjects: 'Esplora i Progetti',
      ctaArticles: 'Leggi Articoli Tecnici',
      ctaContact: 'Contattami',
      metrics: {
        experience: { value: '5+ anni', label: 'Ingegneria del Software' },
        repositories: { value: '33+', label: 'Repository GitHub' },
        enterpriseScale: { value: 'UEM e AnyMarket', label: 'Sistemi Critici' },
        languages: { value: '2 Lingue', label: 'Portoghese e inglese' },
      },
    },
    projects: {
      carouselLabel: 'Carosello dei progetti',
      carouselPrevious: 'Precedente',
      carouselNext: 'Successivo',
      sectionTitle: 'Progetti Recenti e Architettura',
      sectionSubtitle: 'Soluzioni concrete incentrate su resilienza, Clean Architecture, analisi di dati aperti e isolamento multi-tenant.',
      filterAll: 'Tutti i Progetti',
      filterFullstack: 'Fullstack e Web',
      filterBackend: 'Backend e Java',
      filterDataTools: 'Dati e Strumenti',
      badgeLatest: 'Piattaforma Recente',
      badgeFeatured: 'In Evidenza',
      labelContext: 'Contesto e Problema',
      labelAudience: 'Pubblico di Riferimento',
      labelHighlights: 'Caratteristiche Architetturali',
      buttonViewDemo: 'Visualizza Applicazione',
      buttonViewCode: 'Codice Sorgente',
      buttonDetails: 'Dettagli Tecnici',
      modalClose: 'Chiudi',
      architectureOverview: 'Panoramica dell\'Architettura',
      keySolutions: 'Funzionalità Chiave e Resilienza',
      labelTechnical: 'Panoramica tecnica',
      labelGallery: 'Galleria di schermate',
      screenshotsCount: 'schermate',
    },
    articles: {
      carouselLabel: 'Carosello degli articoli',
      carouselPrevious: 'Precedente',
      carouselNext: 'Successivo',
      sectionTitle: 'Articoli Tecnici e Saggi',
      sectionSubtitle: 'Condividere lezioni pratiche su ingegneria del software aziendale, architettura pulita, concorrenza e database.',
      filterAll: 'Tutti gli Argomenti',
      readTime: 'min di lettura',
      publishedOn: 'Pubblicato il',
      readArticle: 'Leggi Articolo Completo',
      backToArticles: 'Torna agli Articoli',
      keyTakeawaysTitle: 'Punti Chiave e Principi di Progettazione',
      conclusionTitle: 'Considerazioni Conclusive',
      shareArticle: 'Condividi',
      copied: 'Link copiato negli appunti!',
    },
    experience: {
      sectionTitle: 'Percorso Professionale',
      sectionSubtitle: 'Modernizzazione di monolite storici, infrastruttura marketplace ad alto traffico e sviluppo web enterprise.',
      present: 'Presente',
      responsibilitiesTitle: 'Risultati e Impatto Tecnico',
    },
    education: {
      sectionTitle: 'Formazione e Certificazioni',
      sectionSubtitle: 'Impegno costante nello studio avanzato dell\'ingegneria del software e dei sistemi distribuiti.',
      languagesTitle: 'Lingue',
    },
    skills: {
      sectionTitle: 'Competenze Tecniche',
      sectionSubtitle: 'Competenze consolidate in ambienti di produzione critici e architetture scalabili.',
      backend: 'Backend e Architettura',
      frontend: 'Frontend e Web',
      databaseMessaging: 'Database e Messaggistica',
      devopsCloud: 'DevOps, Container e Cloud',
      testingObservability: 'Testing, Metriche e Osservabilità',
    },
    contact: {
      sectionTitle: 'Parliamo Insieme',
      sectionSubtitle: 'Sentiti libero di contattarmi per discutere di opportunità professionali, system design o progetti congiunti.',
      directContact: 'Canali Diretti',
      emailLabel: 'Email Professionale',
      phoneLabel: 'Telefono / WhatsApp',
      locationLabel: 'Posizione',
      socialLabel: 'Profili Professionali',
      copyEmail: 'Copia email',
      copied: 'Copiato negli appunti!',
      sendEmail: 'Invia Messaggio',
      openWhatsapp: 'Apri WhatsApp',
    },
    footer: {
      rights: 'Tutti i diritti riservati.',
      builtWith: 'Realizzato con React, TypeScript e Tailwind CSS.',
      sourceCode: 'Codice su GitHub',
    },
  },
  fr: {
    nav: {
      overview: 'Aperçu',
      projects: 'Projets',
      articles: 'Articles & Essais',
      experience: 'Expérience',
      skills: 'Compétences',
      contact: 'Contact',
      viewArticles: 'Onglet Articles',
      downloadResume: 'Curriculum Vitae (PDF)',
    },
    hero: {
      greeting: 'Bonjour, je suis Victor Hugo Silva',
      title: 'Développeur Java FullStack',
      subtitle: 'Plus de 5 ans d’expérience dans la conception de microservices à haut débit, d’architectures d’entreprise pilotées par les événements et d’interfaces web modernes.',
      specialization: 'Spécialiste en Java 21 LTS, Spring Boot, PostgreSQL RLS, Apache Kafka, Redis, Docker/K8s et l’écosystème React/Next.js.',
      location: 'Maringá, PR — Brésil',
      status: 'Disponible pour de nouveaux défis et projets d’envergure',
      ctaProjects: 'Explorer les Projets',
      ctaArticles: 'Lire les Articles Techniques',
      ctaContact: 'Me Contacter',
      metrics: {
        experience: { value: '5+ ans', label: 'Génie Logiciel' },
        repositories: { value: '33+', label: 'Dépôts sur GitHub' },
        enterpriseScale: { value: 'UEM & AnyMarket', label: 'Systèmes Critiques' },
        languages: { value: '2 Langues', label: 'Portugais et anglais' },
      },
    },
    projects: {
      carouselLabel: 'Carrousel de projets',
      carouselPrevious: 'Précédent',
      carouselNext: 'Suivant',
      sectionTitle: 'Projets Récents & Architecture',
      sectionSubtitle: 'Des solutions issues de problèmes réels, axées sur la résilience, la Clean Architecture, les données ouvertes et le multi-tenant.',
      filterAll: 'Tous les Projets',
      filterFullstack: 'Fullstack & Web',
      filterBackend: 'Backend & Java',
      filterDataTools: 'Données & Utilitaires',
      badgeLatest: 'Plus Récent',
      badgeFeatured: 'En Vedette',
      labelContext: 'Contexte & Problématique',
      labelAudience: 'Public Cible',
      labelHighlights: 'Points Forts d’Ingénierie',
      buttonViewDemo: 'Voir l’Application',
      buttonViewCode: 'Voir le Code',
      buttonDetails: 'Détails Techniques',
      modalClose: 'Fermer',
      architectureOverview: 'Vue d’Ensemble de l’Architecture',
      keySolutions: 'Fonctionnalités Clés & Résilience',
      labelTechnical: 'Vue technique',
      labelGallery: 'Galerie de captures',
      screenshotsCount: 'captures',
    },
    articles: {
      carouselLabel: 'Carrousel d’articles',
      carouselPrevious: 'Précédent',
      carouselNext: 'Suivant',
      sectionTitle: 'Articles & Essais Techniques',
      sectionSubtitle: 'Partage d’apprentissages pratiques sur le génie logiciel d’entreprise, la Clean Architecture, la concurrence et les bases de données.',
      filterAll: 'Tous les Thèmes',
      readTime: 'min de lecture',
      publishedOn: 'Publié le',
      readArticle: 'Lire l’Article Complet',
      backToArticles: 'Retour aux Articles',
      keyTakeawaysTitle: 'Points Clés & Principes d’Architecture',
      conclusionTitle: 'Remarques Conclusives',
      shareArticle: 'Partager',
      copied: 'Lien copié dans le presse-papier !',
    },
    experience: {
      sectionTitle: 'Parcours Professionnel',
      sectionSubtitle: 'Modernisation de monolithes hérités, infrastructure marketplace à fort trafic et applications web d’entreprise.',
      present: 'Présent',
      responsibilitiesTitle: 'Principales Livraisons & Impact',
    },
    education: {
      sectionTitle: 'Formation & Certifications',
      sectionSubtitle: 'Engagement continu envers la spécialisation en développement de systèmes distribués.',
      languagesTitle: 'Langues',
    },
    skills: {
      sectionTitle: 'Compétences Techniques',
      sectionSubtitle: 'Technologies éprouvées dans des environnements de production exigeants.',
      backend: 'Backend & Architecture',
      frontend: 'Frontend & Web',
      databaseMessaging: 'Bases de Données & Messagerie',
      devopsCloud: 'DevOps, Conteneurs & Cloud',
      testingObservability: 'Tests, Métriques & Observabilité',
    },
    contact: {
      sectionTitle: 'Discutons Ensemble',
      sectionSubtitle: 'N’hésitez pas à me contacter pour échanger sur des opportunités en ingénierie logicielle ou des collaborations techniques.',
      directContact: 'Canaux Directs',
      emailLabel: 'Courriel Professionnel',
      phoneLabel: 'Téléphone / WhatsApp',
      locationLabel: 'Localisation',
      socialLabel: 'Réseaux Professionnels',
      copyEmail: 'Copier l’email',
      copied: 'Copié dans le presse-papier !',
      sendEmail: 'Envoyer un Message',
      openWhatsapp: 'Ouvrir WhatsApp',
    },
    footer: {
      rights: 'Tous droits réservés.',
      builtWith: 'Conçu avec React, TypeScript et Tailwind CSS.',
      sourceCode: 'Code sur GitHub',
    },
  },
};
