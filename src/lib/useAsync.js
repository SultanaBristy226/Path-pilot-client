import { useEffect, useState, useCallback } from 'react';

export function useAsync(fn, deps = [], { immediate = true } = {}) {
  const [state, setState] = useState({ loading: immediate, error: null, data: null });

  const run = useCallback(async (...args) => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const data = await fn(...args);
      setState({ loading: false, error: null, data });
      return data;
    } catch (error) {
      setState({ loading: false, error, data: null });
      throw error;
    }
  }, deps);

  useEffect(() => {
    if (immediate) run().catch(() => {});
  }, deps);

  return { ...state, refetch: run, run };
}