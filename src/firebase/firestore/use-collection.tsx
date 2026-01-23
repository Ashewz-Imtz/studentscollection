'use client';
import { useEffect, useState, useRef } from 'react';
import { onSnapshot, Query, DocumentData, collection, getDocs, queryEqual } from 'firebase/firestore';

export function useCollection<T>(query: Query | null) {
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const queryRef = useRef<Query | null>(query);

  useEffect(() => {
    if (query && !queryEqual(queryRef.current || query, query)) {
        queryRef.current = query;
    }
  }, [query]);

  useEffect(() => {
    if (!queryRef.current) {
      setData([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    // Initial fetch to get the loading state right
    getDocs(queryRef.current)
      .then(snapshot => {
        const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as unknown as T));
        setData(docs);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });

    // Listen for real-time updates
    const unsubscribe = onSnapshot(
      queryRef.current,
      (snapshot) => {
        const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as unknown as T));
        setData(docs);
        setError(null);
      },
      (err) => {
        console.error(err);
        setError(err);
      }
    );

    return () => unsubscribe();
  }, [queryRef.current]);

  return { data, loading, error };
}
