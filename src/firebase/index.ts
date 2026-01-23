import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

function initializeFirebaseServices(): { app: FirebaseApp; auth: Auth; firestore: Firestore; } {
  const isConfigLoaded = Object.values(firebaseConfig).every(val => !val.startsWith('REPLACE_WITH_YOUR'));

  if (!isConfigLoaded) {
    throw new Error('Firebase config is not loaded. Please replace placeholder values in src/firebase/config.ts');
  }

  const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
  const auth = getAuth(app);
  const firestore = getFirestore(app);

  return { app, auth, firestore };
}

export function initializeFirebase() {
  const { app, auth, firestore } = initializeFirebaseServices();
  return { app, auth, firestore };
}

export { FirebaseProvider, useFirebase, useFirebaseApp, useFirestore, useAuth } from './provider';
export { FirebaseClientProvider } from './client-provider';
export { useUser } from './auth/use-user';
export { useCollection } from './firestore/use-collection';
export { useDoc } from './firestore/use-doc';
