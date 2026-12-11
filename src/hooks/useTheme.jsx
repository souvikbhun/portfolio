import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

const THEME_STORAGE_KEY = 'sb_portfolio_theme';

const ThemeContext = createContext({
    theme: 'light',
    isDark: false,
    isTransitioning: false,
    toggleTheme: () => {},
});

function getInitialTheme() {
    try {
        const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (saved === 'dark' || saved === 'light') return saved;
    } catch {
        // Ignore storage errors
    }
    return 'light';
}

function applyThemeAttributes(nextTheme) {
    const root = document.documentElement;
    root.setAttribute('data-theme', nextTheme);
    root.style.colorScheme = nextTheme;
    if (document.body) {
        document.body.classList.toggle('v-dark', nextTheme === 'dark');
        document.body.classList.toggle('v-light', nextTheme === 'light');
    }
}

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(getInitialTheme);
    const [burnRequest, setBurnRequest] = useState(null);
    const burnTimerRef = useRef(null);

    useEffect(() => {
        applyThemeAttributes(theme);
        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch {
            // Ignore storage errors
        }
    }, [theme]);

    useEffect(() => {
        return () => {
            if (burnTimerRef.current) {
                clearTimeout(burnTimerRef.current);
            }
        };
    }, []);

    const toggleTheme = useCallback(
        (event) => {
            const nextTheme = theme === 'dark' ? 'light' : 'dark';
            const prefersReducedMotion =
                window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            if (prefersReducedMotion) {
                setTheme(nextTheme);
                return;
            }

            let originX = window.innerWidth - 48;
            let originY = 42;
            const targetEl = event?.currentTarget;
            if (targetEl && typeof targetEl.getBoundingClientRect === 'function') {
                const rect = targetEl.getBoundingClientRect();
                originX = rect.left + rect.width / 2;
                originY = rect.top + rect.height / 2;
            }

            if (burnTimerRef.current) {
                clearTimeout(burnTimerRef.current);
            }

            setBurnRequest({
                id: Date.now(),
                fromTheme: theme,
                toTheme: nextTheme,
                originX,
                originY,
                onCoverReady: () => {
                    setTheme(nextTheme);
                },
                onComplete: () => {
                    setBurnRequest(null);
                },
            });
        },
        [theme]
    );

    return (
        <ThemeContext.Provider
            value={{
                theme,
                isDark: theme === 'dark',
                isTransitioning: Boolean(burnRequest),
                toggleTheme,
                burnRequest,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
