# Victor Hugo Silva — Portfólio Profissional FullStack

Portfólio moderno, sóbrio e de alta densidade técnica desenvolvido para apresentar projetos reais de engenharia de software, arquitetura de sistemas corporativos, histórico profissional e artigos técnicos.

---

## 🌟 Destaques do Projeto

- **Design Sóbrio, Leve & Refinado**: Inspirado em referências modernas (*Timmy O'Mahony*, *Annie Bombanie*, *Ian Dunkerley*, *Rhuan Bello*, *iuricode* e *Thainan Prado*), com alta legibilidade, contraste equilibrado e sem excesso de animações.
- **Suporte Nativo a 5 Idiomas (i18n)**:
  - 🇧🇷 **Português** (Nativo / Padrão)
  - 🇺🇸 **English** (Full Professional)
  - 🇪🇸 **Español**
  - 🇮🇹 **Italiano**
  - 🇫🇷 **Français**
  *(Troca instantânea de idioma sem recarregamento de página, com persistência em `localStorage`)*.
- **Modo Escuro / Claro (Dark & Light Mode)**: Paleta zinc/slate refinada com detecção automática da preferência do sistema operacional e alternância manual.
- **Aba & Página Dedicada para Artigos**:
  - Aba exclusiva na barra de navegação para publicações e ensaios técnicos.
  - Leitor modal imersivo com blocos de código com botão de cópia, destaques de aprendizado e tempo estimado de leitura.
- **Exemplificações com Prints Reais dos Projetos**:
  - Cada projeto inclui captura visual real da aplicação, links diretos para código no GitHub e demonstração online.
  - Seções estruturadas para **Contexto & Problema Resolvido**, **Público-Alvo** e **Destaques de Engenharia**.
- **Dados Reais e Verificados**: Baseado estritamente no currículo profissional e nos repositórios públicos em [github.com/victor-reghini](https://github.com/victor-reghini).

---

## ✏️ Conteúdo editável sem código

Projetos, artigos, experiência, formação, habilidades e contato são lidos do **Firebase (Firestore)** e editados no painel **`/#/admin`** (login Google, restrito a administradores). Sem configuração, o site usa o conteúdo embutido em `src/data`. Passo a passo em [`docs/CONTEUDO-DINAMICO.md`](docs/CONTEUDO-DINAMICO.md).

---

## 🚀 Tecnologias Utilizadas

| Camada | Ferramenta / Biblioteca |
| :--- | :--- |
| **Framework & UI** | React 19 + TypeScript |
| **Bundler & Build Tool** | Vite 8 + Rolldown |
| **Estilização** | Tailwind CSS v4 |
| **Ícones** | Lucide React + Vetores SVG customizados |
| **Internacionalização** | Context API nativa com TypeScript tipado |
| **Runtime & Gestor de Pacotes** | Bun / Node.js (compatível com npm, pnpm, yarn) |

---

## 📁 Estrutura do Projeto

```
Portfolio/
├── public/
│   ├── images/
│   │   ├── avatar.jpg                    # Foto de perfil de Victor Hugo Silva
│   │   └── projects/                     # Prints em alta resolução dos projetos
│   │       ├── ecommerce-livraria.svg    # E-commerce, PDV PWA e Backoffice (Java 21 + Next.js 15)
│   │       ├── gestao-projetos.png       # Gestor de Projetos e Ideias (React + Kanban)
│   │       ├── lotery-statistics.png     # Atlas Estatístico das Loterias Caixa
│   │       ├── mapa-eleicoes.png         # Mapa Eleitoral do Brasil (TSE/IBGE + 3D)
│   │       ├── dev-books.png             # DevBooks Classroom
│   │       ├── design-patterns.jpg       # Learning Design Patterns
│   │       ├── wheel-of-procrastination.png # Roleta Anti-Procrastinação
│   │       ├── event-schedule.jpg        # Sincroniza • Agendador Coletivo
│   │       ├── meli-browser.png          # Mercado Livre Category Browser
│   │       ├── temperamentos.jpg         # Teste dos 4 Temperamentos
│   │       └── biblioteca.svg            # Biblioteca REST API (Java 17 Spring Boot)
├── src/
│   ├── components/
│   │   ├── Header.tsx                    # Barra de navegação com seletor de idioma e tema
│   │   ├── Hero.tsx                      # Apresentação, métricas e links rápidos
│   │   ├── ProjectsSection.tsx           # Grid de projetos com filtros e prints
│   │   ├── ProjectModal.tsx              # Modal de detalhes de arquitetura do projeto
│   │   ├── ArticlesSection.tsx           # Aba/seção de artigos e ensaios com filtros por tag
│   │   ├── ArticleModal.tsx              # Leitor completo de artigo com código e conclusões
│   │   ├── ExperienceSection.tsx         # Linha do tempo profissional (UEM, AnyMarket, Unid)
│   │   ├── SkillsSection.tsx             # Matriz técnica por domínio
│   │   ├── EducationSection.tsx          # Formação acadêmica e certificações (UniCesumar)
│   │   ├── ContactSection.tsx            # Canais de contato com cópia de email/telefone
│   │   ├── Footer.tsx                    # Rodapé do site
│   │   └── Icons.tsx                     # Ícones vetoriais de redes sociais
│   ├── context/
│   │   ├── LanguageContext.tsx           # Provedor de idiomas (pt, en, es, it, fr)
│   │   └── ThemeContext.tsx              # Provedor de tema (dark/light)
│   ├── data/
│   │   ├── projects.ts                   # Metadados e textos de todos os projetos
│   │   ├── articles.ts                   # Artigos técnicos completos
│   │   ├── experience.ts                 # Experiências, formação e competências
│   │   └── translations.ts               # Dicionário de tradução para os 5 idiomas
│   ├── types/
│   │   └── index.ts                      # Interfaces TypeScript
│   ├── App.tsx                           # Layout principal
│   ├── main.tsx                          # Ponto de montagem React
│   └── index.css                         # Configurações do Tailwind CSS
├── dist/                                 # Build de produção estático pronto para deploy
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🛠️ Como Executar Localmente

### Usando Bun (Recomendado)
```bash
# Instalar dependências
bun install

# Executar em modo desenvolvimento
bun run dev

# Gerar build de produção
bun run build

# Pré-visualizar o build de produção
bun run preview
```

### Usando Node.js / NPM
```bash
npm install
npm run dev
npm run build
npm run preview
```

---

## ✍️ Como Publicar Novos Artigos

Para adicionar um novo artigo técnico ao site:

1. Abra o arquivo [src/data/articles.ts](file:///home/npd/Downloads/projects/Portfolio/src/data/articles.ts).
2. Adicione um novo objeto seguindo a interface `Article`:
```typescript
{
  id: 'meu-novo-artigo',
  slug: 'meu-novo-artigo',
  title: {
    pt: 'Título em Português',
    en: 'Title in English',
    es: 'Título en Español',
    it: 'Titolo in Italiano',
    fr: 'Titre en Français',
  },
  summary: {
    pt: 'Resumo objetivo do artigo...',
    en: 'Article summary...',
    es: 'Resumen del artículo...',
    it: 'Sommario dell\'articolo...',
    fr: 'Résumé de l\'article...',
  },
  publishedAt: '2026-11-20',
  readTimeMinutes: 6,
  tags: ['Java', 'Spring Boot', 'Kafka'],
  content: {
    pt: {
      introduction: '...',
      sections: [
        {
          heading: '1. Primeiro Tópico',
          body: 'Explicação detalhada...',
          codeBlock: {
            language: 'java',
            code: '// Código de exemplo'
          }
        }
      ],
      conclusion: '...',
      keyTakeaways: ['Lição 1', 'Lição 2']
    },
    en: { /* ... */ },
    es: { /* ... */ },
    it: { /* ... */ },
    fr: { /* ... */ }
  }
}
```
3. Salve o arquivo e o artigo aparecerá automaticamente na aba de artigos e na listagem com filtros!

---

## 🚢 Como Fazer o Deploy

O projeto é 100% estático (Single-Page Application) e configurado com caminhos relativos (`base: './'`), podendo ser publicado em qualquer serviço de hospedagem estática:

### GitHub Pages
1. No repositório [victor-reghini/Portfolio](https://github.com/victor-reghini/Portfolio), acesse **Settings** > **Pages**.
2. Em **Build and deployment**, selecione **GitHub Actions** ou configure para publicar a pasta `dist` / branch `gh-pages`.

### Netlify
1. Conecte o repositório no Netlify.
2. Comando de build: `npm run build` ou `bun run build`.
3. Diretório de publicação: `dist`.
4. O `netlify.toml` libera na varredura de segredos da Netlify só as chaves `VITE_FIREBASE_*` (configuração web pública do Firebase, que fica em `.env.production` e no bundle). Se um deploy falhar com "Secrets scanning found instances of secrets", confira se a variável citada está nessa lista (`SECRETS_SCAN_OMIT_KEYS`); nunca coloque ali chaves privadas.

### Vercel
1. Importe o repositório na Vercel.
2. Framework preset: **Vite**.
3. Diretório de saída: `dist`.
