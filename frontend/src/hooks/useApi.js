import { useEffect, useState } from 'react';
import { api } from '../api/client.js';

// GET a path, with loading, error and reload. Results for an old path are ignored.
export default function useApi(path) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({});
  const key = `${path}#${attempt}`;

  useEffect(() => {
    let active = true;
    api
      .get(path)
      .then(({ data }) => active && setResult({ key, data }))
      .catch((error) => active && setResult({ key, error }));
    return () => {
      active = false;
    };
  }, [path, key]);

  const current = result.key === key ? result : {};
  return {
    data: current.data,
    error: current.error,
    loading: result.key !== key,
    reload: () => setAttempt((n) => n + 1),
  };
}
