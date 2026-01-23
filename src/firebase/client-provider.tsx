'use client';
import { useState, useEffect } from 'react';
import { FirebaseProvider, type FirebaseServices } from './provider';
import { initializeFirebase } from '.';

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [services, setServices] = useState<FirebaseServices | null>(null);

  useEffect(() => {
    setServices(initializeFirebase());
  }, []);

  if (!services) {
    // During SSR and initial client render, return null
    // to match the server's output and avoid hydration errors.
    return null;
  }

  return <FirebaseProvider {...services}>{children}</FirebaseProvider>;
}
