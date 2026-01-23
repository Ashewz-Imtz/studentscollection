'use client';
import { useEffect, useState, useRef } from 'react';
import { onSnapshot, DocumentReference, refEqual } from 'firebase/firestore';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

export function useDoc<T>(ref: DocumentReference | null) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const docRef = useRef<DocumentReference | null>(null);
  // The ref object from doc() can be unstable.
  // We use refEqual to only update our stored ref if the path has actually changed.
  if (ref) {
    if (!docRef.current || !refEqual(docRef.current, ref)) {
      docRef.current = ref;
    }
  } else {
      docRef.current = null;
  }
  const stableRef = docRef.current;

  useEffect(() => {
    if (!stableRef) {
      setData(null);
      setLoading(false);
      return;
    }

    setLoading(true);

    const unsubscribe = onSnapshot(
      stableRef,
      (docSnap) => {
        if (docSnap.exists()) {
          setData({ id: docSnap.id, ...docSnap.data() } as T);
        } else {
          setData(null);
        }
        setLoading(false);
        setError(null);
      },
      async (err: any) => {
        if (err.code === 'permission-denied' && stableRef) {
            const permissionError = new FirestorePermissionError({
              path: stableRef.path,
              operation: 'get',
            });
            errorEmitter.emit('permission-error', permissionError);
        } else {
            console.error(err);
        }
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [stableRef]);

  return { data, loading, error };
}
