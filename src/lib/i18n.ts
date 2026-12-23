import type { Language } from '../types';

export const LANGUAGES: Language[] = ['pt', 'en', 'es', 'it', 'fr'];

export const LANGUAGE_NAMES: Record<Language, string> = {
  pt: 'Português',
  en: 'English',
  es: 'Español',
  it: 'Italiano',
  fr: 'Français',
};

const isLangMap = (value: unknown): value is Record<string, unknown> => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const keys = Object.keys(value);
  return keys.length > 0 && keys.every((k) => (LANGUAGES as string[]).includes(k));
};

/**
 * Percorre o conteúdo e, em todo objeto indexado por idioma ({ pt, en, es, it, fr }),
 * preenche os idiomas ausentes com o primeiro disponível (pt → en → demais).
 * Assim é possível cadastrar só em português/inglês pelo painel sem quebrar nenhum idioma da interface.
 */
export function fillLanguages<T>(value: T): T {
  if (Array.isArray(value)) return value.map(fillLanguages) as T;
  if (!value || typeof value !== 'object') return value;
  const source = value as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(source)) out[k] = fillLanguages(v);
  if (isLangMap(source)) {
    const fallbackKey = (['pt', 'en', ...LANGUAGES] as Language[]).find((l) => isFilled(out[l]));
    if (fallbackKey) {
      for (const l of LANGUAGES) if (!isFilled(out[l])) out[l] = out[fallbackKey];
    }
  }
  return out as T;
}

function isFilled(v: unknown): boolean {
  if (v === undefined || v === null) return false;
  if (typeof v === 'string') return v.trim() !== '';
  if (Array.isArray(v)) return v.some(isFilled);
  if (typeof v === 'object') return Object.values(v as object).some(isFilled);
  return true;
}

/** Firestore rejeita `undefined`; remove-os (e vazios opcionais) antes de gravar. */
export function toPlain<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}
