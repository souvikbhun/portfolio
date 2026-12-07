import { createContext, useContext, useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LenisContext = createContext({
    scrollToTarget: () => {},
    stop: () => {},
    start: () => {},
});

export function LenisProvider({ children }) {
    const lenisRef = useRef(null);

    useEffect(() => {
        const prefersReducedMotion =
            window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) return undefined;

        const lenis = new Lenis({
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        lenisRef.current = lenis;
        lenis.on('scroll', ScrollTrigger.update);

        const updateTicker = (time) => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(updateTicker);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(updateTicker);
            lenis.off('scroll', ScrollTrigger.update);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    const scrollToTarget = useCallback((target, options = {}) => {
        const lenis = lenisRef.current;
        const { offset = -72, duration = 1.15, immediate = false } = options;

        if (lenis) {
            lenis.scrollTo(target, { offset, duration, immediate });
            return;
        }

        if (typeof target === 'number') {
            window.scrollTo({ top: Math.max(0, target), behavior: immediate ? 'auto' : 'smooth' });
            return;
        }

        const el = typeof target === 'string' ? document.querySelector(target) : target;
        if (!el) return;
        const topPos = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: Math.max(0, topPos), behavior: immediate ? 'auto' : 'smooth' });
    }, []);

    const stop = useCallback(() => {
        if (lenisRef.current) lenisRef.current.stop();
    }, []);

    const start = useCallback(() => {
        if (lenisRef.current) lenisRef.current.start();
    }, []);

    return (
        <LenisContext.Provider value={{ scrollToTarget, stop, start }}>
            {children}
        </LenisContext.Provider>
    );
}

export function useLenis() {
    return useContext(LenisContext);
}
