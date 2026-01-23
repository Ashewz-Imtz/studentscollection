'use client';
import { useMemo } from 'react';
import { FirebaseProvider, type FirebaseServices } from './provider';
import { initializeFirebase } from '.';

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const firebaseServices = useMemo<FirebaseServices | null>(() => {
    if (typeof window !== 'undefined') {
      return initializeFirebase();
    }
    return null;
  }, []);

  if (!firebaseServices) {
    // Return a loading state or null during server-side rendering
    return null;
  }

  return <FirebaseProvider {...firebaseServices}>{children}</FirebaseProvider>;
}
