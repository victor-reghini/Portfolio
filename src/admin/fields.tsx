import React, { createContext, useContext, useState } from 'react';
import { ArrowDown, ArrowUp, ImagePlus, Plus, Trash2 } from 'lucide-react';
import type { Language } from '../types';
import { blankObject, type Field } from '../content/schema';
import { LANGUAGE_NAMES } from '../lib/i18n';
import { isStorageConfigured, uploadImage } from '../lib/firebase';
import { compressImage } from './image';

/** Idioma que está sendo editado agora (um seletor para o formulário inteiro). */
export const EditLangContext = createContext<Language>('pt');

const inputClass =
  'w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-sky-500/40';
const labelClass = 'block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1';
const helpClass = 'text-[11px] text-zinc-500 dark:text-zinc-400 mt-1';

type Obj = Record<string, any>;

export const Fields: React.FC<{ fields: Field[]; value: Obj; onChange: (v: Obj) => void; lockedKeys?: string[] }> = ({ fields, value, onChange, lockedKeys }) => (
  <div className="space-y-4">
    {fields.map((f) => (
      <FieldEditor
        key={f.key}
        field={f}
        value={value?.[f.key]}
        onChange={(v) => onChange({ ...value, [f.key]: v })}
        locked={lockedKeys?.includes(f.key)}
      />
    ))}
  </div>
);

const Wrapper: React.FC<{ field: Field; children: React.ReactNode }> = ({ field, children }) => (
  <div>
    <label className={labelClass}>{field.label}</label>
    {children}
    {'help' in field && field.help && <p className={helpClass}>{field.help}</p>}
  </div>
);

const TagsInput: React.FC<{ value: string[]; onChange: (v: string[]) => void }> = ({ value, onChange }) => {
  const [text, setText] = useState((value ?? []).join(', '));
  return (
    <input
      className={inputClass}
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        onChange(e.target.value.split(',').map((x) => x.trim()).filter(Boolean));
      }}
    />
  );
};

const LinesInput: React.FC<{ value: string[]; onChange: (v: string[]) => void }> = ({ value, onChange }) => {
  const [text, setText] = useState((value ?? []).join('\n'));
  return (
    <textarea
      className={`${inputClass} min-h-28 font-mono text-xs`}
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        onChange(e.target.value.split('\n').map((x) => x.trim()).filter(Boolean));
      }}
    />
  );
};

const ImageInput: React.FC<{ value: string; onChange: (v: string) => void }> = ({ value, onChange }) => {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const onFile = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const blob = await compressImage(file);
      const base = file.name.replace(/\.[^.]+$/, '').replace(/[^a-z0-9-_]+/gi, '-');
      onChange(await uploadImage(blob, `${base}.${blob.type === 'image/webp' ? 'webp' : file.name.split('.').pop()}`));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <input className={inputClass} value={value ?? ''} onChange={(e) => onChange(e.target.value)} placeholder="https://… ou ./images/…" />
        {isStorageConfigured && (
          <label className="shrink-0 inline-flex items-center gap-1.5 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <ImagePlus className="w-4 h-4" />
            {busy ? 'Enviando…' : 'Enviar'}
            <input type="file" accept="image/*" className="hidden" disabled={busy} onChange={(e) => void onFile(e.target.files?.[0])} />
          </label>
        )}
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
      {value && <img src={value} alt="" className="max-h-32 rounded-lg border border-zinc-200 dark:border-zinc-700" />}
    </div>
  );
};

export const FieldEditor: React.FC<{ field: Field; value: any; onChange: (v: any) => void; locked?: boolean }> = ({ field, value, onChange, locked }) => {
  const lang = useContext(EditLangContext);

  switch (field.type) {
    case 'text':
    case 'url':
    case 'date':
      return (
        <Wrapper field={field}>
          <input
            className={inputClass}
            type={field.type === 'date' ? 'date' : 'text'}
            value={value ?? ''}
            placeholder={'placeholder' in field ? field.placeholder : undefined}
            disabled={locked}
            onChange={(e) => onChange(e.target.value)}
          />
        </Wrapper>
      );
    case 'textarea':
      return (
        <Wrapper field={field}>
          <textarea className={`${inputClass} min-h-28`} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
        </Wrapper>
      );
    case 'number':
      return (
        <Wrapper field={field}>
          <input className={inputClass} type="number" value={value ?? 0} onChange={(e) => onChange(Number(e.target.value))} />
        </Wrapper>
      );
    case 'checkbox':
      return (
        <label className="flex items-center gap-2 text-sm text-zinc-800 dark:text-zinc-200">
          <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
          {field.label}
        </label>
      );
    case 'select':
      return (
        <Wrapper field={field}>
          <select className={inputClass} value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
            {field.options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </Wrapper>
      );
    case 'image':
      return (
        <Wrapper field={field}>
          <ImageInput value={value} onChange={onChange} />
        </Wrapper>
      );
    case 'tags':
      return (
        <Wrapper field={field}>
          <TagsInput value={value} onChange={onChange} />
        </Wrapper>
      );
    case 'lines':
      return (
        <Wrapper field={field}>
          <LinesInput value={value} onChange={onChange} />
        </Wrapper>
      );
    case 'i18n': {
      const current = (value ?? {}) as Record<Language, string>;
      const set = (text: string) => onChange({ ...current, [lang]: text });
      return (
        <Wrapper field={{ ...field, label: `${field.label} · ${LANGUAGE_NAMES[lang]}` }}>
          {field.multiline ? (
            <textarea className={`${inputClass} min-h-24`} value={current[lang] ?? ''} onChange={(e) => set(e.target.value)} />
          ) : (
            <input className={inputClass} value={current[lang] ?? ''} onChange={(e) => set(e.target.value)} />
          )}
        </Wrapper>
      );
    }
    case 'i18n-lines': {
      const current = (value ?? {}) as Record<Language, string[]>;
      return (
        <Wrapper field={{ ...field, label: `${field.label} · ${LANGUAGE_NAMES[lang]}` }}>
          <LinesInput key={lang} value={current[lang] ?? []} onChange={(v) => onChange({ ...current, [lang]: v })} />
        </Wrapper>
      );
    }
    case 'group': {
      if (field.optional && (value === undefined || value === null)) {
        return (
          <button type="button" className="text-xs px-2.5 py-1 rounded border border-dashed border-zinc-400 text-zinc-600 dark:text-zinc-300" onClick={() => onChange(blankObject(field.fields))}>
            + {field.label}
          </button>
        );
      }
      return (
        <fieldset className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 space-y-3">
          <legend className="px-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300 flex items-center gap-2">
            {field.label}
            {field.optional && (
              <button type="button" className="text-[11px] text-red-600 underline" onClick={() => onChange(undefined)}>remover</button>
            )}
          </legend>
          <Fields fields={field.fields} value={value ?? {}} onChange={onChange} />
        </fieldset>
      );
    }
    case 'i18n-group': {
      const current = (value ?? {}) as Record<Language, Obj>;
      return (
        <fieldset className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 space-y-3">
          <legend className="px-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300">{field.label} · {LANGUAGE_NAMES[lang]}</legend>
          <Fields key={lang} fields={field.fields} value={current[lang] ?? {}} onChange={(v) => onChange({ ...current, [lang]: v })} />
        </fieldset>
      );
    }
    case 'list': {
      const items = (Array.isArray(value) ? value : []) as Obj[];
      const move = (i: number, d: number) => {
        const next = [...items];
        const j = i + d;
        if (j < 0 || j >= next.length) return;
        [next[i], next[j]] = [next[j]!, next[i]!];
        onChange(next);
      };
      return (
        <fieldset className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 space-y-3">
          <legend className="px-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300">{field.label} ({items.length})</legend>
          {items.map((item, i) => (
            <div key={i} className="rounded-lg bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 p-3 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>{field.itemLabel} {i + 1}</span>
                <span className="flex gap-1">
                  <button type="button" aria-label="Subir" onClick={() => move(i, -1)} className="p-1 hover:text-zinc-900 dark:hover:text-zinc-100"><ArrowUp className="w-3.5 h-3.5" /></button>
                  <button type="button" aria-label="Descer" onClick={() => move(i, 1)} className="p-1 hover:text-zinc-900 dark:hover:text-zinc-100"><ArrowDown className="w-3.5 h-3.5" /></button>
                  <button type="button" aria-label="Remover" onClick={() => onChange(items.filter((_, k) => k !== i))} className="p-1 text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                </span>
              </div>
              <Fields fields={field.fields} value={item} onChange={(v) => onChange(items.map((x, k) => (k === i ? v : x)))} />
            </div>
          ))}
          <button type="button" onClick={() => onChange([...items, blankObject(field.fields)])} className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-dashed border-zinc-400 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <Plus className="w-3.5 h-3.5" /> Adicionar {field.itemLabel.toLowerCase()}
          </button>
        </fieldset>
      );
    }
  }
};
