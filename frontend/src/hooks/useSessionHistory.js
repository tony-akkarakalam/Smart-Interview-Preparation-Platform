import { useCallback, useEffect, useMemo, useState } from 'react';

const USER_KEY = 'smart-interview-user';
const HISTORY_KEY = 'smart-interview-history';

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function useSessionHistory() {
  const [history, setHistory] = useState(() => readStorage(HISTORY_KEY, []));
  const userId = useMemo(() => {
    const existing = localStorage.getItem(USER_KEY);
    if (existing) return existing;
    const randomId = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const next = `user-${randomId}`;
    localStorage.setItem(USER_KEY, next);
    return next;
  }, []);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-50)));
  }, [history]);

  const addAttempt = useCallback((attempt) => {
    setHistory((current) => [...current, { ...attempt, savedAt: new Date().toISOString() }].slice(-50));
  }, []);

  return { userId, history, addAttempt };
}
