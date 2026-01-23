'use client';
import { useEffect, useState, useRef } from 'react';
import { onSnapshot, DocumentReference, doc, getDoc,
    // @ts-ignore
    refEqual, 
} from 'firebase/firestore';

export function useDoc<T>(ref: DocumentReference | null) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refRef = useRef<DocumentReference | null>(ref);

  useEffect(() => {
    if (ref && !refEqual(refRef.current || ref, ref)) {
        refRef.current = ref;
    }
  }, [ref]);

  useEffect(() => {
    if (!refRef.current) {
      setData(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    
    // Initial fetch for loading state
    getDoc(refRef.current)
      .then(docSnap => {
        if (docSnap.exists()) {
          setData({ id: docSnap.id, ...docSnap.data() } as T);
        } else {
          setData(null);
        }
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });

    // Real-time listener
    const unsubscribe = onSnapshot(
      refRef.current,
      (docSnap) => {
        if (docSnap.exists()) {
          setData({ id: docSnap.id, ...docSnap.data() } as T);
        } else {
          setData(null);
        }
        setError(null);
      },
      (err) => {
        console.error(err);
        setError(err);
      }
    );

    return () => unsubscribe();
  }, [refRef.current]);

  return { data, loading, error };
}
