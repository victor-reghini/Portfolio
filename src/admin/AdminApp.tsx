import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Code2, Columns2, DatabaseZap, LogOut, Plus, Save, Trash2 } from 'lucide-react';
import type { Language, PortfolioContent } from '../types';
import { collections, profileFields, blankObject, prune, slugify, withDefaults, type CollectionKey } from '../content/schema';
import { COLLECTIONS, deleteItem, isAdmin, loadRemoteContent, saveItem, saveProfile, seedFromStatic, type RemoteContent } from '../content/repository';
import { staticContent } from '../content/static';
import { useContentState } from '../content/ContentContext';
import { getFirebase, isFirebaseConfigured, useEmulators } from '../lib/firebase';
import { LANGUAGES, LANGUAGE_NAMES } from '../lib/i18n';
import { EditLangContext, Fields } from './fields';
import { hasPreview, PreviewPane } from './previews';

type Tab = CollectionKey | 'profile';
type Obj = Record<string, any>;
type Session = { uid: string; email: string | null; admin: boolean } | null;

const btn = 'inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50';
const primary = `${btn} bg-sky-600 text-white hover:bg-sky-700`;
const ghost = `${btn} border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800`;

const AdminApp: React.FC = () => {
  const [session, setSession] = useState<Session>(null);
  const [ready, setReady] = useState(false);
  const [authError, setAuthError] = useState('');
  const [wide, setWide] = useState(false);

  useEffect(() => {
    document.title = 'Painel · Portfólio';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex,nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setReady(true);
      return;
    }
    let unsub: (() => void) | undefined;
    (async () => {
      const { auth } = await getFirebase();
      const { onAuthStateChanged } = await import('firebase/auth');
      unsub = onAuthStateChanged(auth, async (user) => {
        setSession(user ? { uid: user.uid, email: user.email, admin: await isAdmin(user.uid) } : null);
        setReady(true);
      });
    })().catch((e) => {
      setAuthError(String(e));
      setReady(true);
    });
    return () => unsub?.();
  }, []);

  const signInGoogle = async () => {
    setAuthError('');
    try {
      const { auth } = await getFirebase();
      const { GoogleAuthProvider, signInWithPopup } = await import('firebase/auth');
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (e) {
      setAuthError((e as Error).message);
    }
  };

  const signInEmulator = async (email: string, password: string) => {
    setAuthError('');
    try {
      const { auth } = await getFirebase();
      const { signInWithEmailAndPassword } = await import('firebase/auth');
      await signInWithEmailAndPassword(auth, email, password);
    } catch (e) {
      setAuthError((e as Error).message);
    }
  };

  const signOut = async () => {
    const { auth } = await getFirebase();
    const { signOut: out } = await import('firebase/auth');
    await out(auth);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className={`${wide ? 'max-w-[1900px]' : 'max-w-6xl'} mx-auto px-4 py-3 flex items-center justify-between gap-3`}>
          <div className="flex items-center gap-3">
            <a href="#/" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100" title="Voltar ao site"><ArrowLeft className="w-4 h-4" /></a>
            <h1 className="font-bold">Painel do portfólio</h1>
          </div>
          {session && (
            <div className="flex items-center gap-3 text-xs text-zinc-500">
              <span>{session.email}</span>
              <button onClick={() => void signOut()} className={ghost}><LogOut className="w-4 h-4" /> Sair</button>
            </div>
          )}
        </div>
      </header>

      <main className={`${wide ? 'max-w-[1900px]' : 'max-w-6xl'} mx-auto px-4 py-6`}>
        {!ready ? (
          <p className="text-sm text-zinc-500">Carregando…</p>
        ) : !isFirebaseConfigured ? (
          <Notice title="Firebase não configurado">
            Defina as variáveis <code>VITE_FIREBASE_*</code> (veja <code>docs/CONTEUDO-DINAMICO.md</code>) e gere o site novamente. Enquanto isso o site usa o conteúdo embutido no código.
          </Notice>
        ) : !session ? (
          <Login onGoogle={signInGoogle} onEmulator={signInEmulator} error={authError} />
        ) : !session.admin ? (
          <Notice title="Conta sem permissão de edição">
            Você entrou como <b>{session.email}</b>, mas esta conta ainda não é administradora. No console do Firebase, crie na coleção <code>admins</code> um documento com o ID{' '}
            <code data-testid="uid">{session.uid}</code> (pode estar vazio) e recarregue esta página.
          </Notice>
        ) : (
          <Editor onWideChange={setWide} />
        )}
      </main>
    </div>
  );
};

const Notice: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="max-w-xl mx-auto mt-10 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-2">
    <h2 className="font-bold">{title}</h2>
    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{children}</p>
  </div>
);

const Login: React.FC<{ onGoogle: () => void; onEmulator: (e: string, p: string) => void; error: string }> = ({ onGoogle, onEmulator, error }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <div className="max-w-sm mx-auto mt-10 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
      <h2 className="font-bold">Entrar</h2>
      <button onClick={onGoogle} className={`${primary} w-full justify-center`}>Entrar com Google</button>
      {useEmulators && (
        <form className="space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800" onSubmit={(e) => { e.preventDefault(); onEmulator(email, password); }}>
          <p className="text-[11px] text-amber-600">Modo emulador (somente desenvolvimento)</p>
          <input aria-label="E-mail" className="w-full rounded border px-2 py-1.5 text-sm bg-transparent" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input aria-label="Senha" type="password" className="w-full rounded border px-2 py-1.5 text-sm bg-transparent" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button className={`${ghost} w-full justify-center`}>Entrar (emulador)</button>
        </form>
      )}
      {error && <p className="text-xs text-red-600 break-words">{error}</p>}
    </div>
  );
};

const Editor: React.FC<{ onWideChange: (wide: boolean) => void }> = ({ onWideChange }) => {
  const { reload } = useContentState();
  const [tab, setTab] = useState<Tab>('projects');
  const [remote, setRemote] = useState<RemoteContent | null>(null);
  const [message, setMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // fora de uma coleção com pré-visualização o painel volta à largura normal
  useEffect(() => { if (tab === 'profile' || !hasPreview(tab)) onWideChange(false); }, [tab, onWideChange]);

  const refresh = useCallback(async () => {
    setRemote(await loadRemoteContent());
    await reload();
  }, [reload]);

  useEffect(() => {
    refresh().catch((e) => setMessage({ kind: 'error', text: `Falha ao ler o Firestore: ${(e as Error).message}` }));
  }, [refresh]);

  const run: Run = async (label, fn) => {
    setBusy(true);
    setMessage(null);
    try {
      const result = await fn();
      await refresh();
      setMessage({ kind: 'ok', text: result || label });
    } catch (e) {
      setMessage({ kind: 'error', text: (e as Error).message });
    } finally {
      setBusy(false);
    }
  };

  const importAll = (overwrite: boolean) =>
    run('Conteúdo importado.', async () => {
      const r = await seedFromStatic(staticContent, overwrite);
      return `Importação: ${r.written} gravados, ${r.skipped} já existiam.`;
    });

  const missing = remote ? COLLECTIONS.filter((c) => !remote[c]) : [];
  const tabs: { key: Tab; label: string }[] = [
    ...(Object.keys(collections) as CollectionKey[]).map((k) => ({ key: k as Tab, label: collections[k].label })),
    { key: 'profile', label: 'Perfil & contato' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((t) => (
          <button key={t.key} onClick={() => { setTab(t.key); setMessage(null); }}
            className={`px-3 py-1.5 rounded-lg text-sm ${tab === t.key ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold' : 'border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {message && (
        <div role="status" className={`rounded-lg px-3 py-2 text-sm ${message.kind === 'ok' ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300' : 'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300'}`}>
          {message.text}
        </div>
      )}

      {!remote ? (
        <p className="text-sm text-zinc-500">Carregando dados do Firestore…</p>
      ) : tab === 'profile' ? (
        <ProfileEditor remote={remote} busy={busy} run={run} />
      ) : !remote[tab] ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-6 space-y-3 max-w-2xl">
          <h2 className="font-bold flex items-center gap-2"><DatabaseZap className="w-4 h-4" /> Esta seção ainda usa o conteúdo embutido no código</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Para editar pelo painel, importe primeiro o conteúdo atual para o Firestore (não sobrescreve nada que já exista). Seções pendentes: {missing.map((m) => collections[m].label).join(', ')}.
          </p>
          <button disabled={busy} onClick={() => void importAll(false)} className={primary}>Importar conteúdo atual</button>
        </div>
      ) : (
        <CollectionEditor key={tab} name={tab} items={remote[tab] as Obj[]} busy={busy} run={run} onWideChange={onWideChange} />
      )}

      {remote && missing.length === 0 && (
        <details className="text-xs text-zinc-500">
          <summary className="cursor-pointer">Avançado</summary>
          <div className="mt-2 flex items-center gap-3">
            <button disabled={busy} onClick={() => { if (window.confirm('Isso sobrescreve TODO o conteúdo do Firestore com a versão embutida no código. Continuar?')) void importAll(true); }} className={ghost}>
              Restaurar conteúdo original do código
            </button>
          </div>
        </details>
      )}
    </div>
  );
};

type Run = (label: string, fn: () => Promise<void | string>) => Promise<void>;

const LangTabs: React.FC<{ lang: Language; setLang: (l: Language) => void }> = ({ lang, setLang }) => (
  <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Idioma em edição">
    <span className="text-xs text-zinc-500 mr-1">Idioma:</span>
    {LANGUAGES.map((l) => (
      <button key={l} role="tab" aria-selected={lang === l} type="button" onClick={() => setLang(l)}
        className={`px-2.5 py-1 rounded-md text-xs font-mono ${lang === l ? 'bg-sky-600 text-white' : 'border border-zinc-300 dark:border-zinc-700'}`}>
        {l.toUpperCase()}
      </button>
    ))}
    <span className="text-[11px] text-zinc-500 ml-2">{LANGUAGE_NAMES[lang]} — idiomas em branco usam o português.</span>
  </div>
);

const SPLIT_KEY = 'portfolio-admin:tela-dividida';
const readSplit = (): boolean => {
  try {
    const saved = localStorage.getItem(SPLIT_KEY);
    if (saved !== null) return saved === '1';
  } catch { /* sem localStorage */ }
  return window.innerWidth >= 1280;
};

const CollectionEditor: React.FC<{ name: CollectionKey; items: Obj[]; busy: boolean; run: Run; onWideChange: (wide: boolean) => void }> = ({ name, items, busy, run, onWideChange }) => {
  const meta = collections[name];
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Obj | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [lang, setLang] = useState<Language>('pt');
  const [jsonMode, setJsonMode] = useState(false);
  const [jsonText, setJsonText] = useState('');
  const [jsonError, setJsonError] = useState('');
  const [split, setSplit] = useState(readSplit);
  const canPreview = hasPreview(name);
  const showPreview = canPreview && split && !!draft;

  const toggleSplit = () => {
    const next = !split;
    setSplit(next);
    try { localStorage.setItem(SPLIT_KEY, next ? '1' : '0'); } catch { /* ignora */ }
  };

  // a tela fica mais larga enquanto a pré-visualização está ativa
  useEffect(() => {
    onWideChange(canPreview && split);
    return () => onWideChange(false);
  }, [canPreview, split, onWideChange]);

  const sorted = useMemo(
    () => [...items].sort((a, b) => name === 'articles' ? String(b.publishedAt).localeCompare(String(a.publishedAt)) : (a.order ?? 1e9) - (b.order ?? 1e9)),
    [items, name],
  );

  const open = (item: Obj | null) => {
    setJsonMode(false);
    setJsonError('');
    if (item) {
      setIsNew(false);
      setSelectedId(item.id);
      setDraft(withDefaults(meta.fields, item));
    } else {
      setIsNew(true);
      setSelectedId(null);
      const next = Math.max(0, ...items.map((i) => Number(i.order) || 0)) + 10;
      setDraft({ ...blankObject(meta.fields), ...(name !== 'articles' ? { order: next } : { publishedAt: new Date().toISOString().slice(0, 10), readTimeMinutes: 5 }), ...(name === 'projects' ? { category: 'fullstack' } : {}) });
    }
  };

  const previewDraft = useMemo<Obj | null>(() => {
    if (!draft) return null;
    if (!jsonMode) return draft;
    try { return JSON.parse(jsonText) as Obj; } catch { return draft; }
  }, [draft, jsonMode, jsonText]);

  const [idText, setIdText] = useState('');
  useEffect(() => setIdText(draft?.id ?? ''), [draft?.id, isNew, selectedId]);

  const switchJson = (on: boolean) => {
    if (on && draft) setJsonText(JSON.stringify({ ...draft, id: idText || draft.id }, null, 2));
    if (!on) {
      try {
        const parsed = JSON.parse(jsonText);
        setDraft(withDefaults(meta.fields, parsed));
        setJsonError('');
      } catch (e) {
        setJsonError(`JSON inválido: ${(e as Error).message}`);
        return;
      }
    }
    setJsonMode(on);
  };

  const save = () =>
    run('Salvo. O site já reflete a alteração.', async () => {
      let value: Obj;
      if (jsonMode) {
        value = JSON.parse(jsonText);
      } else {
        value = { ...draft, id: idText.trim() || draft!.id };
      }
      if (!value.id) value.id = slugify(String(meta.idFrom(value) ?? '')) || `item-${Date.now()}`;
      if (!/^[a-z0-9][a-z0-9_-]*$/i.test(value.id)) throw new Error('O ID deve conter apenas letras, números, "-" e "_".');
      if (!meta.title(value)?.toString().trim()) throw new Error('Preencha o título/nome (em português).');
      if (isNew && items.some((i) => i.id === value.id)) throw new Error(`Já existe um item com o ID "${value.id}".`);
      if (name === 'articles' && !value.slug) value.slug = value.id;
      await saveItem(name, prune(value) as { id: string });
      setSelectedId(value.id);
      setIsNew(false);
      setDraft(withDefaults(meta.fields, value));
    });

  const remove = () => {
    if (!selectedId) return;
    if (items.length <= 1) {
      void run('', async () => { throw new Error('Mantenha pelo menos um item: sem itens, o site volta a exibir o conteúdo embutido no código.'); });
      return;
    }
    if (!window.confirm(`Excluir "${meta.title(draft ?? {})}"? Esta ação não pode ser desfeita.`)) return;
    void run('Item excluído.', async () => {
      await deleteItem(name, selectedId);
      setDraft(null);
      setSelectedId(null);
    });
  };

  return (
    <div className={`grid grid-cols-1 gap-6 ${showPreview ? 'lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_minmax(0,1fr)]' : 'lg:grid-cols-[280px_1fr]'}`}>
      <aside className="space-y-2">
        <button onClick={() => open(null)} className={`${primary} w-full justify-center`}><Plus className="w-4 h-4" /> Novo {meta.singular}</button>
        <ul className="space-y-1.5 max-h-[70vh] overflow-y-auto pr-1" aria-label={meta.label}>
          {sorted.map((item) => (
            <li key={item.id}>
              <button onClick={() => open(item)}
                className={`w-full text-left rounded-lg border px-3 py-2 text-sm ${selectedId === item.id ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/30' : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800'}`}>
                <div className="font-medium truncate">{meta.title(item) || item.id}</div>
                <div className="text-[11px] text-zinc-500 truncate font-mono">{meta.subtitle?.(item)}</div>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <section>
        {!draft ? (
          <p className="text-sm text-zinc-500">Selecione um item ou crie um novo.</p>
        ) : (
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-bold">{isNew ? `Novo ${meta.singular}` : `Editando: ${meta.title(draft) || selectedId}`}</h2>
              <div className="flex gap-2">
                {canPreview && (
                  <button type="button" onClick={toggleSplit} aria-pressed={split} title="Mostra o artigo como no site, ao lado do formulário (melhor em telas largas)" className={`${ghost} ${split ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-500' : ''}`}>
                    <Columns2 className="w-4 h-4" /> Tela dividida
                  </button>
                )}
                <button type="button" onClick={() => switchJson(!jsonMode)} className={ghost}><Code2 className="w-4 h-4" /> {jsonMode ? 'Formulário' : 'JSON'}</button>
                {!isNew && <button type="button" disabled={busy} onClick={remove} className={`${ghost} text-red-600`}><Trash2 className="w-4 h-4" /> Excluir</button>}
                <button type="button" disabled={busy} onClick={() => void save()} className={primary}><Save className="w-4 h-4" /> Salvar</button>
              </div>
            </div>

            {jsonMode ? (
              <div className="space-y-2">
                <textarea aria-label="JSON do item" className="w-full min-h-[50vh] font-mono text-xs rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 p-3" value={jsonText} onChange={(e) => setJsonText(e.target.value)} />
                {jsonError && <p className="text-xs text-red-600">{jsonError}</p>}
              </div>
            ) : (
              <EditLangContext.Provider value={lang}>
                <LangTabs lang={lang} setLang={setLang} />
                <div>
                  <label className="block text-xs font-semibold mb-1">ID (identificador único)</label>
                  <input aria-label="ID" className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm font-mono disabled:opacity-60"
                    value={idText} disabled={!isNew} placeholder="deixe em branco para gerar a partir do título" onChange={(e) => setIdText(e.target.value)} />
                </div>
                <Fields fields={meta.fields} value={draft} onChange={setDraft} />
              </EditLangContext.Provider>
            )}
          </div>
        )}
      </section>

      {showPreview && previewDraft && (
        <div className="lg:col-span-2 xl:col-span-1 min-w-0">
          <PreviewPane collection={name} draft={previewDraft} lang={lang} />
        </div>
      )}
    </div>
  );
};

const ProfileEditor: React.FC<{ remote: RemoteContent; busy: boolean; run: Run }> = ({ remote, busy, run }) => {
  const initial = useMemo(
    () => withDefaults(profileFields, { ...staticContent.profile, ...remote.profile, hero: { ...staticContent.profile.hero, ...remote.profile?.hero } }) as Obj,
    [remote.profile],
  );
  const [draft, setDraft] = useState<Obj>(initial);
  const [lang, setLang] = useState<Language>('pt');
  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-5 max-w-3xl">
      <div className="flex items-center justify-between">
        <h2 className="font-bold">Perfil, contato e abertura do site</h2>
        <button disabled={busy} onClick={() => void run('Perfil salvo.', () => saveProfile(prune(draft) as PortfolioContent['profile']))} className={primary}><Save className="w-4 h-4" /> Salvar</button>
      </div>
      <EditLangContext.Provider value={lang}>
        <LangTabs lang={lang} setLang={setLang} />
        <Fields fields={profileFields} value={draft} onChange={setDraft} />
      </EditLangContext.Provider>
    </div>
  );
};

export default AdminApp;
