// USE LOAD
//
// A small helper that loads data for a screen and reloads it every time the screen is opened.
//
//   const { data, loading, error } = useLoad(fetchBalance, 0);
//
// - loader: a function that returns the data (for example fetchBalance from pointsService).
//   It must be defined OUTSIDE the component, or wrapped in useCallback, so it stays the same.
// - initialValue: what to show until the data arrives (0, '', [] and so on).
// - loading is true until the first answer, error is a message if something failed.

import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';

export default function useLoad(loader, initialValue) {
  const [data, setData] = useState(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;

      async function run() {
        try {
          const result = await loader();
          if (!cancelled) {
            setData(result);
            setError('');
          }
        } catch (problem) {
          if (!cancelled) {
            setError(problem.message || 'Something went wrong. Please try again.');
          }
        } finally {
          if (!cancelled) {
            setLoading(false);
          }
        }
      }

      run();

      return () => {
        cancelled = true;
      };
    }, [loader])
  );

  return { data, loading, error };
}
