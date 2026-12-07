import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes GSAP hero reveal, floating portrait, scroll-triggered reveals,
 * education parallax image, and About arrow float within a scoped gsap.context().
 */
export function useScrollAnimations(containerRef) {
    useLayoutEffect(() => {
        const root = containerRef.current;
        if (!root) return undefined;

        const prefersReducedMotion =
            window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) return undefined;

        const ctx = gsap.context(() => {
            const heroEls = root.querySelectorAll('.hero-reveal');
            if (heroEls.length) {
                gsap.from(heroEls, {
                    y: 24,
                    opacity: 0,
                    duration: 0.9,
                    stagger: 0.08,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                });
            }

            const portraitFrame = root.querySelector('.hero-portrait-frame');
            if (portraitFrame) {
                gsap.to(portraitFrame, {
                    y: -6,
                    duration: 3.2,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });
            }

            gsap.utils.toArray(root.querySelectorAll('.reveal-up')).forEach((el) => {
                gsap.from(el, {
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 88%',
                        once: true,
                    },
                    y: 28,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                });
            });

            root.querySelectorAll('.parallax-img').forEach((img) => {
                gsap.fromTo(
                    img,
                    { yPercent: -6 },
                    {
                        yPercent: 6,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: img.parentElement,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 1.2,
                        },
                    }
                );
            });

            const arrowSvg = root.querySelector('#Layer_1');
            if (arrowSvg) {
                gsap.to(arrowSvg, {
                    x: 6,
                    y: 6,
                    duration: 1.8,
                    repeat: -1,
                    yoyo: true,
                    ease: 'power1.inOut',
                });
            }
        }, root);

        const handleWindowLoad = () => {
            ScrollTrigger.refresh();
        };

        window.addEventListener('load', handleWindowLoad);
        const refreshRaf = requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });

        return () => {
            window.removeEventListener('load', handleWindowLoad);
            cancelAnimationFrame(refreshRaf);
            ctx.revert();
        };
    }, [containerRef]);
}

