'use client';

import { useState, useEffect } from 'react';

type Theme = 'dark' | 'light';

export function useTheme() {
    const [theme, setThemeState] = useState<Theme>('dark');

    /* Read saved preference or OS preference on mount */
    useEffect(() => {
        const stored = localStorage.getItem('accelix-theme') as Theme | null;
        if (stored) {
            setThemeState(stored);
            document.documentElement.setAttribute('data-theme', stored);
        } else {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            const initial: Theme = prefersDark ? 'dark' : 'light';
            setThemeState(initial);
            document.documentElement.setAttribute('data-theme', initial);
        }
    }, []);

    const setTheme = (next: Theme) => {
        setThemeState(next);
        localStorage.setItem('accelix-theme', next);
        document.documentElement.setAttribute('data-theme', next);
    };

    return { theme, setTheme };
}
