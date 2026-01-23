'use client';
import { useEffect, useState, useRef } from 'react';
import { onSnapshot, Query, queryEqual } from 'firebase/firestore';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

export function useCollection<T>(query: Query | null) {
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const queryRef = useRef<Query | null>(null);
  // The query object from collection() can be unstable.
  // We use queryEqual to only update our stored ref if the query has actually changed.
  if (query) {
    if (!queryRef.current || !queryEqual(queryRef.current, query)) {
      queryRef.current = query;
    }
  } else {
    queryRef.current = null;
  }
  const stableQuery = queryRef.current;

  useEffect(() => {
    if (!stableQuery) {
      setData([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const unsubscribe = onSnapshot(
      stableQuery,
      (snapshot) => {
        const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as unknown as T));
        setData(docs);
        setLoading(false);
        setError(null);
      },
      async (err: any) => {
        // NOTE: A query path is not easily available on the query object.
        // We can't provide full context to FirestorePermissionError.
        if (err.code === 'permission-denied') {
          const permissionError = new FirestorePermissionError({
            path: 'unknown (collection query)',
            operation: 'list',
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
  }, [stableQuery]);

  return { data, loading, error };
}
