/**
 * Configuração do Firebase (somente variáveis de ambiente; nada de credenciais no código).
 * Sem as variáveis, o site funciona normalmente com o conteúdo estático embutido e o painel admin fica desativado.
 * O SDK é carregado sob demanda para não pesar no primeiro carregamento.
 */
const env = import.meta.env;

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: env.VITE_FIREBASE_APP_ID as string | undefined,
};

export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
/** Apenas para desenvolvimento/testes com os emuladores locais do Firebase. */
export const useEmulators = env.VITE_FIREBASE_EMULATOR === 'true';
export const isStorageConfigured = Boolean(firebaseConfig.storageBucket);

type FirebaseBundle = {
  db: import('firebase/firestore').Firestore;
  auth: import('firebase/auth').Auth;
};

let bundlePromise: Promise<FirebaseBundle> | null = null;

export function getFirebase(): Promise<FirebaseBundle> {
  if (!isFirebaseConfigured) return Promise.reject(new Error('Firebase não configurado.'));
  if (!bundlePromise) {
    bundlePromise = (async () => {
      const [{ initializeApp }, firestore, authSdk] = await Promise.all([
        import('firebase/app'),
        import('firebase/firestore'),
        import('firebase/auth'),
      ]);
      const app = initializeApp(firebaseConfig);
      const db = firestore.getFirestore(app);
      const auth = authSdk.getAuth(app);
      if (useEmulators) {
        firestore.connectFirestoreEmulator(db, '127.0.0.1', 8080);
        authSdk.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
      }
      return { db, auth };
    })();
  }
  return bundlePromise;
}

/** Envia uma imagem ao Firebase Storage e devolve a URL pública. */
export async function uploadImage(file: Blob, name: string): Promise<string> {
  if (!isStorageConfigured) throw new Error('Firebase Storage não configurado (VITE_FIREBASE_STORAGE_BUCKET).');
  const [{ getApp }, storage] = await Promise.all([import('firebase/app'), import('firebase/storage')]);
  await getFirebase();
  const bucketRef = storage.ref(storage.getStorage(getApp()), `images/${Date.now()}-${name}`);
  await storage.uploadBytes(bucketRef, file, { contentType: file.type || 'image/webp' });
  return storage.getDownloadURL(bucketRef);
}
