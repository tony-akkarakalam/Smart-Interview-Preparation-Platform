import { useEffect, useState } from 'react';

const THEME_KEY = 'smart-interview-theme';

function resolveTheme(mode) {
  if (mode === 'auto') {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  return mode;
}

export function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'dark');

  useEffect(() => {
    const applyTheme = () => {
      const resolved = resolveTheme(theme);
      document.documentElement.classList.toggle('light', resolved === 'light');
      document.documentElement.classList.toggle('dark', resolved === 'dark');
    };

    localStorage.setItem(THEME_KEY, theme);
    applyTheme();

    const media = window.matchMedia('(prefers-color-scheme: light)');
    if (media.addEventListener) {
      media.addEventListener('change', applyTheme);
      return () => media.removeEventListener('change', applyTheme);
    }

    media.addListener(applyTheme);
    return () => media.removeListener(applyTheme);
  }, [theme]);

  return { theme, setTheme };
}
