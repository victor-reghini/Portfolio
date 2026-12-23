import type { PortfolioContent } from '../types';
import { getFirebase } from '../lib/firebase';
import { toPlain } from '../lib/i18n';

/** Coleções do Firestore (um documento por item; id do documento = id do item). */
export const COLLECTIONS = ['projects', 'articles', 'experiences', 'education', 'skillCategories'] as const;
export type CollectionName = (typeof COLLECTIONS)[number];

export const PROFILE_PATH = ['site', 'profile'] as const;

export interface RemoteContent {
  projects?: PortfolioContent['projects'];
  articles?: PortfolioContent['articles'];
  experiences?: PortfolioContent['experiences'];
  education?: PortfolioContent['education'];
  skillCategories?: PortfolioContent['skillCategories'];
  profile?: PortfolioContent['profile'];
}

/** Lê tudo do Firestore. Coleção vazia/ausente = undefined (o site usa o conteúdo embutido). */
export async function loadRemoteContent(): Promise<RemoteContent> {
  const { db } = await getFirebase();
  const { collection, getDocs, doc, getDoc } = await import('firebase/firestore');
  const result: RemoteContent = {};
  await Promise.all([
    ...COLLECTIONS.map(async (name) => {
      const snap = await getDocs(collection(db, name));
      if (!snap.empty) {
        (result as Record<string, unknown>)[name] = snap.docs.map((d) => ({ ...d.data(), id: d.id }));
      }
    }),
    (async () => {
      const snap = await getDoc(doc(db, ...PROFILE_PATH));
      if (snap.exists()) result.profile = snap.data() as PortfolioContent['profile'];
    })(),
  ]);
  return result;
}

export async function saveItem(name: CollectionName, item: { id: string }): Promise<void> {
  const { db } = await getFirebase();
  const { doc, setDoc } = await import('firebase/firestore');
  await setDoc(doc(db, name, item.id), toPlain(item));
}

export async function deleteItem(name: CollectionName, id: string): Promise<void> {
  const { db } = await getFirebase();
  const { doc, deleteDoc } = await import('firebase/firestore');
  await deleteDoc(doc(db, name, id));
}

export async function saveProfile(profile: PortfolioContent['profile']): Promise<void> {
  const { db } = await getFirebase();
  const { doc, setDoc } = await import('firebase/firestore');
  await setDoc(doc(db, ...PROFILE_PATH), toPlain(profile));
}

/**
 * Importa o conteúdo embutido para o Firestore.
 * `overwrite=false` só cria o que ainda não existe (não sobrescreve edições feitas pelo painel).
 */
export async function seedFromStatic(content: PortfolioContent, overwrite: boolean): Promise<{ written: number; skipped: number }> {
  const { db } = await getFirebase();
  const { doc, getDoc, setDoc } = await import('firebase/firestore');
  let written = 0;
  let skipped = 0;
  const put = async (ref: ReturnType<typeof doc>, data: unknown) => {
    if (!overwrite && (await getDoc(ref)).exists()) {
      skipped++;
      return;
    }
    await setDoc(ref, toPlain(data) as Record<string, unknown>);
    written++;
  };
  for (const name of COLLECTIONS) {
    for (const item of content[name] as { id: string }[]) await put(doc(db, name, item.id), item);
  }
  await put(doc(db, ...PROFILE_PATH), content.profile);
  return { written, skipped };
}

export async function isAdmin(uid: string): Promise<boolean> {
  const { db } = await getFirebase();
  const { doc, getDoc } = await import('firebase/firestore');
  try {
    return (await getDoc(doc(db, 'admins', uid))).exists();
  } catch {
    return false;
  }
}
