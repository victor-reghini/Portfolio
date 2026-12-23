import type { Language } from '../types';
import { LANGUAGES } from '../lib/i18n';

/**
 * Descrição declarativa dos dados. Serve a dois propósitos:
 *  1. o painel /#/admin gera os formulários a partir dela;
 *  2. o site normaliza o que vem do Firestore (campos ausentes ganham valores padrão),
 *     para que um cadastro incompleto nunca quebre a página.
 */
export type Field =
  | { type: 'text' | 'textarea' | 'date' | 'url'; key: string; label: string; help?: string; placeholder?: string }
  | { type: 'number'; key: string; label: string; help?: string }
  | { type: 'checkbox'; key: string; label: string; help?: string }
  | { type: 'select'; key: string; label: string; options: { value: string; label: string }[] }
  | { type: 'image'; key: string; label: string; help?: string }
  | { type: 'tags'; key: string; label: string; help?: string }
  | { type: 'lines'; key: string; label: string; help?: string }
  | { type: 'i18n'; key: string; label: string; multiline?: boolean; help?: string }
  | { type: 'i18n-lines'; key: string; label: string; help?: string }
  | { type: 'list'; key: string; label: string; itemLabel: string; fields: Field[] }
  | { type: 'group'; key: string; label: string; fields: Field[]; optional?: boolean }
  | { type: 'i18n-group'; key: string; label: string; fields: Field[] };

export type CollectionKey = 'projects' | 'articles' | 'experiences' | 'education' | 'skillCategories';

const orderField: Field = { type: 'number', key: 'order', label: 'Ordem de exibição', help: 'Menor número aparece primeiro.' };

export const projectFields: Field[] = [
  { type: 'text', key: 'title', label: 'Título' },
  { type: 'select', key: 'category', label: 'Categoria', options: [
    { value: 'fullstack', label: 'Fullstack & Web' },
    { value: 'backend', label: 'Backend & Java' },
    { value: 'data-tools', label: 'Dados & Utilitários' },
  ] },
  { type: 'checkbox', key: 'featured', label: 'Destaque (selo "Featured")' },
  orderField,
  { type: 'i18n', key: 'tagline', label: 'Resumo curto (tagline)' },
  { type: 'image', key: 'image', label: 'Imagem de capa', help: 'URL da imagem (ex.: ./images/projetos/x.webp) ou envio ao Firebase Storage.' },
  { type: 'url', key: 'githubUrl', label: 'Link do GitHub' },
  { type: 'url', key: 'liveUrl', label: 'Link da demonstração online' },
  { type: 'tags', key: 'technologies', label: 'Tecnologias', help: 'Separe por vírgula.' },
  { type: 'i18n', key: 'context', label: 'Contexto & problema', multiline: true },
  { type: 'i18n', key: 'targetAudience', label: 'Público-alvo', multiline: true },
  { type: 'i18n-lines', key: 'engineeringHighlights', label: 'Destaques de engenharia', help: 'Um item por linha.' },
  { type: 'i18n', key: 'architectureDescription', label: 'Visão técnica (arquitetura)', multiline: true, help: 'Sem dados sensíveis: nada de hosts, chaves, variáveis de ambiente ou custos.' },
  { type: 'list', key: 'screenshots', label: 'Galeria de imagens', itemLabel: 'Imagem', fields: [
    { type: 'image', key: 'src', label: 'Imagem' },
    { type: 'i18n', key: 'caption', label: 'Legenda' },
  ] },
  { type: 'date', key: 'updatedAt', label: 'Atualizado em' },
];

export const articleFields: Field[] = [
  { type: 'i18n', key: 'title', label: 'Título' },
  { type: 'text', key: 'slug', label: 'Slug (URL amigável)' },
  { type: 'date', key: 'publishedAt', label: 'Data de publicação' },
  { type: 'number', key: 'readTimeMinutes', label: 'Tempo de leitura (min)' },
  { type: 'tags', key: 'tags', label: 'Tags', help: 'Separe por vírgula.' },
  { type: 'i18n', key: 'summary', label: 'Resumo', multiline: true },
  { type: 'i18n-group', key: 'content', label: 'Conteúdo', fields: [
    { type: 'textarea', key: 'introduction', label: 'Introdução' },
    { type: 'list', key: 'sections', label: 'Seções', itemLabel: 'Seção', fields: [
      { type: 'text', key: 'heading', label: 'Título da seção' },
      { type: 'textarea', key: 'body', label: 'Texto' },
      { type: 'group', key: 'codeBlock', label: 'Bloco de código', optional: true, fields: [
        { type: 'text', key: 'language', label: 'Linguagem (java, ts, sql…)' },
        { type: 'textarea', key: 'code', label: 'Código' },
      ] },
    ] },
    { type: 'textarea', key: 'conclusion', label: 'Conclusão' },
    { type: 'lines', key: 'keyTakeaways', label: 'Pontos-chave', help: 'Um item por linha.' },
  ] },
];

export const experienceFields: Field[] = [
  { type: 'text', key: 'company', label: 'Empresa / instituição' },
  { type: 'i18n', key: 'role', label: 'Cargo' },
  { type: 'i18n', key: 'period', label: 'Período', help: 'Ex.: Nov 2025 – Presente' },
  { type: 'text', key: 'location', label: 'Local' },
  orderField,
  { type: 'i18n', key: 'summary', label: 'Resumo', multiline: true },
  { type: 'i18n-lines', key: 'bullets', label: 'Responsabilidades e entregas', help: 'Um item por linha.' },
  { type: 'tags', key: 'technologies', label: 'Tecnologias', help: 'Separe por vírgula.' },
];

export const educationFields: Field[] = [
  { type: 'text', key: 'institution', label: 'Instituição' },
  { type: 'i18n', key: 'degree', label: 'Curso / formação' },
  { type: 'text', key: 'period', label: 'Período', placeholder: '2026 – 2027' },
  orderField,
  { type: 'i18n', key: 'description', label: 'Descrição', multiline: true },
];

export const skillFields: Field[] = [
  { type: 'i18n', key: 'title', label: 'Nome da categoria' },
  orderField,
  { type: 'list', key: 'skills', label: 'Habilidades', itemLabel: 'Habilidade', fields: [
    { type: 'text', key: 'name', label: 'Nome' },
    { type: 'text', key: 'level', label: 'Nível (opcional)' },
    { type: 'checkbox', key: 'highlight', label: 'Destacar' },
  ] },
];

const metricFields = (key: string, label: string): Field => ({
  type: 'group', key, label, fields: [
    { type: 'i18n', key: 'value', label: 'Valor' },
    { type: 'i18n', key: 'label', label: 'Rótulo' },
  ],
});

export const profileFields: Field[] = [
  { type: 'text', key: 'email', label: 'E-mail' },
  { type: 'text', key: 'phone', label: 'Telefone (como exibido)' },
  { type: 'text', key: 'whatsappNumber', label: 'WhatsApp (só números, com DDI)', placeholder: '5544999999999' },
  { type: 'i18n', key: 'whatsappMessage', label: 'Mensagem inicial do WhatsApp' },
  { type: 'text', key: 'githubUser', label: 'Usuário do GitHub' },
  { type: 'url', key: 'linkedinUrl', label: 'URL do LinkedIn' },
  { type: 'group', key: 'hero', label: 'Abertura do site', fields: [
    { type: 'i18n', key: 'greeting', label: 'Saudação' },
    { type: 'i18n', key: 'title', label: 'Título profissional' },
    { type: 'i18n', key: 'subtitle', label: 'Subtítulo', multiline: true },
    { type: 'i18n', key: 'specialization', label: 'Especialização', multiline: true },
    { type: 'i18n', key: 'location', label: 'Localização' },
    { type: 'i18n', key: 'status', label: 'Status de disponibilidade' },
    { type: 'group', key: 'metrics', label: 'Cartões de métricas', fields: [
      metricFields('experience', 'Experiência'),
      metricFields('repositories', 'Repositórios'),
      metricFields('enterpriseScale', 'Escala corporativa'),
      metricFields('languages', 'Idiomas'),
    ] },
  ] },
];

export const collections: Record<CollectionKey, {
  label: string;
  singular: string;
  fields: Field[];
  title: (item: Record<string, any>) => string;
  subtitle?: (item: Record<string, any>) => string;
  /** Campo-fonte para sugerir o id ao criar. */
  idFrom: (item: Record<string, any>) => string;
}> = {
  projects: { label: 'Projetos', singular: 'projeto', fields: projectFields, title: (i) => i.title, subtitle: (i) => i.category, idFrom: (i) => i.title },
  articles: { label: 'Artigos', singular: 'artigo', fields: articleFields, title: (i) => i.title?.pt || i.title?.en, subtitle: (i) => i.publishedAt, idFrom: (i) => i.title?.pt || i.title?.en || '' },
  experiences: { label: 'Experiência', singular: 'experiência', fields: experienceFields, title: (i) => `${i.company}`, subtitle: (i) => i.period?.pt, idFrom: (i) => i.company },
  education: { label: 'Formação', singular: 'formação', fields: educationFields, title: (i) => i.degree?.pt, subtitle: (i) => i.institution, idFrom: (i) => `${i.institution}-${i.degree?.pt ?? ''}` },
  skillCategories: { label: 'Habilidades', singular: 'categoria', fields: skillFields, title: (i) => i.title?.pt, subtitle: (i) => `${i.skills?.length ?? 0} itens`, idFrom: (i) => i.title?.pt },
};

export const slugify = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);

/** Valor vazio apropriado para cada tipo de campo. */
export function blankValue(field: Field): unknown {
  switch (field.type) {
    case 'number': return 0;
    case 'checkbox': return false;
    case 'tags':
    case 'lines':
    case 'list': return [];
    case 'i18n': return Object.fromEntries(LANGUAGES.map((l) => [l, '']));
    case 'i18n-lines': return Object.fromEntries(LANGUAGES.map((l) => [l, [] as string[]]));
    case 'group': return field.optional ? undefined : blankObject(field.fields);
    case 'i18n-group': return Object.fromEntries(LANGUAGES.map((l) => [l, blankObject(field.fields)]));
    default: return '';
  }
}

export function blankObject(fields: Field[]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const f of fields) {
    const v = blankValue(f);
    if (v !== undefined) out[f.key] = v;
  }
  return out;
}

/** Completa campos ausentes (cadastros parciais) sem alterar o que já existe. */
export function withDefaults<T>(fields: Field[], value: T): T {
  const src = (value && typeof value === 'object' ? value : {}) as Record<string, unknown>;
  const out: Record<string, unknown> = { ...src };
  for (const f of fields) {
    const cur = src[f.key];
    switch (f.type) {
      case 'list':
        out[f.key] = Array.isArray(cur) ? cur.map((item) => withDefaults(f.fields, item)) : [];
        break;
      case 'group':
        if (cur === undefined || cur === null) {
          if (!f.optional) out[f.key] = blankObject(f.fields);
        } else {
          out[f.key] = withDefaults(f.fields, cur);
        }
        break;
      case 'i18n-group':
        out[f.key] = Object.fromEntries(LANGUAGES.map((l) => [l, withDefaults(f.fields, (cur as Record<string, unknown> | undefined)?.[l])]));
        break;
      case 'i18n':
        out[f.key] = Object.fromEntries(LANGUAGES.map((l) => [l, ((cur as Record<string, string> | undefined)?.[l]) ?? '']));
        break;
      case 'i18n-lines':
        out[f.key] = Object.fromEntries(LANGUAGES.map((l) => [l, ((cur as Record<string, string[]> | undefined)?.[l]) ?? []]));
        break;
      case 'tags':
      case 'lines':
        out[f.key] = Array.isArray(cur) ? cur : [];
        break;
      case 'number':
        out[f.key] = typeof cur === 'number' ? cur : cur === undefined ? undefined : Number(cur) || 0;
        if (out[f.key] === undefined) delete out[f.key];
        break;
      case 'checkbox':
        if (cur !== undefined) out[f.key] = Boolean(cur);
        break;
      default:
        if (cur === undefined || cur === null) out[f.key] = '';
    }
  }
  return out as T;
}

/** Remove strings vazias dos mapas de idioma e valores `undefined` antes de gravar. */
export function prune<T>(value: T): T {
  if (Array.isArray(value)) return value.map(prune) as T;
  if (!value || typeof value !== 'object') return value;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (v === undefined) continue;
    const pruned = prune(v);
    if (typeof pruned === 'string' && pruned === '' && (LANGUAGES as string[]).includes(k)) continue;
    out[k] = pruned;
  }
  return out as T;
}

export type { Language };
