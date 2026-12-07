import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import './CustomCursor.css';

const POINTER_SELECTOR = 'a,input,textarea,select,button,.custom-btn,.project-case-btn';

export default function CustomCursor() {
    const cursorRef = useRef(null);
    const textRef = useRef(null);
    const location = useLocation();

    useEffect(() => {
        const el = cursorRef.current;
        const textEl = textRef.current;
        if (!el || !textEl) return undefined;

        const prefersReduced =
            window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        if (prefersReduced || isTouch) return undefined;

        const state = {
            pos: { x: -window.innerWidth, y: -window.innerHeight },
            visible: false,
            visibleInt: null,
        };

        const move = (x, y, duration) => {
            const targetX = x !== undefined ? x : state.pos.x;
            const targetY = y !== undefined ? y : state.pos.y;
            gsap.to(el, {
                x: targetX,
                y: targetY,
                force3D: true,
                overwrite: true,
                ease: 'expo.out',
                duration: state.visible ? (duration !== undefined ? duration : 0.65) : 0,
            });
        };

        const show = () => {
            if (state.visible) return;
            clearTimeout(state.visibleInt);
            el.classList.add('-visible');
            state.visibleInt = setTimeout(() => {
                state.visible = true;
            });
        };

        const hide = () => {
            clearTimeout(state.visibleInt);
            el.classList.remove('-visible');
            state.visibleInt = setTimeout(() => {
                state.visible = false;
            }, 300);
        };

        move(-window.innerWidth, -window.innerHeight, 0);

        const onMouseLeaveBody = () => hide();
        const onMouseEnterBody = () => show();

        const onMouseMove = (e) => {
            state.pos = { x: e.clientX, y: e.clientY };
            move();
            show();
        };

        const onMouseDown = () => el.classList.add('-active');
        const onMouseUp = () => el.classList.remove('-active');

        const onMouseOver = (e) => {
            const target = e.target;
            if (!target || typeof target.closest !== 'function') return;
            const related = e.relatedTarget && typeof e.relatedTarget.closest === 'function' ? e.relatedTarget : null;

            const pointerEl = target.closest(POINTER_SELECTOR);
            const relPointerEl = related ? related.closest(POINTER_SELECTOR) : null;
            if (pointerEl && pointerEl !== relPointerEl) {
                el.classList.add('-pointer');
            }

            if (target.tagName === 'IFRAME') {
                hide();
            }

            const cursorEl = target.closest('[data-cursor]');
            const relCursorEl = related ? related.closest('[data-cursor]') : null;
            if (cursorEl && cursorEl !== relCursorEl && cursorEl.dataset.cursor) {
                el.classList.add(cursorEl.dataset.cursor);
            }

            const textTarget = target.closest('[data-cursor-text]');
            const relTextTarget = related ? related.closest('[data-cursor-text]') : null;
            if (textTarget && textTarget !== relTextTarget && textTarget.dataset.cursorText) {
                textEl.textContent = textTarget.dataset.cursorText;
                el.classList.add('-text');
            }
        };

        const onMouseOut = (e) => {
            const target = e.target;
            if (!target || typeof target.closest !== 'function') return;
            const related = e.relatedTarget && typeof e.relatedTarget.closest === 'function' ? e.relatedTarget : null;

            const pointerEl = target.closest(POINTER_SELECTOR);
            const relPointerEl = related ? related.closest(POINTER_SELECTOR) : null;
            if (pointerEl && pointerEl !== relPointerEl) {
                el.classList.remove('-pointer');
            }

            if (target.tagName === 'IFRAME') {
                show();
            }

            const cursorEl = target.closest('[data-cursor]');
            const relCursorEl = related ? related.closest('[data-cursor]') : null;
            if (cursorEl && cursorEl !== relCursorEl && cursorEl.dataset.cursor) {
                el.classList.remove(cursorEl.dataset.cursor);
                if (relCursorEl && relCursorEl.dataset.cursor) {
                    el.classList.add(relCursorEl.dataset.cursor);
                }
            }

            const textTarget = target.closest('[data-cursor-text]');
            const relTextTarget = related ? related.closest('[data-cursor-text]') : null;
            if (textTarget && textTarget !== relTextTarget) {
                if (relTextTarget && relTextTarget.dataset.cursorText) {
                    textEl.textContent = relTextTarget.dataset.cursorText;
                    el.classList.add('-text');
                } else {
                    el.classList.remove('-text');
                }
            }
        };

        const body = document.body;
        body.addEventListener('mouseleave', onMouseLeaveBody);
        body.addEventListener('mouseenter', onMouseEnterBody);
        body.addEventListener('mousemove', onMouseMove);
        body.addEventListener('mousedown', onMouseDown);
        body.addEventListener('mouseup', onMouseUp);
        body.addEventListener('mouseover', onMouseOver);
        body.addEventListener('mouseout', onMouseOut);

        return () => {
            clearTimeout(state.visibleInt);
            gsap.killTweensOf(el);
            body.removeEventListener('mouseleave', onMouseLeaveBody);
            body.removeEventListener('mouseenter', onMouseEnterBody);
            body.removeEventListener('mousemove', onMouseMove);
            body.removeEventListener('mousedown', onMouseDown);
            body.removeEventListener('mouseup', onMouseUp);
            body.removeEventListener('mouseover', onMouseOver);
            body.removeEventListener('mouseout', onMouseOut);
        };
    }, []);

    // Clear sticky hover states across route changes
    useEffect(() => {
        const el = cursorRef.current;
        if (!el) return;
        el.classList.remove('-pointer', '-text', '-opaque', '-exclusion', '-active');
    }, [location.pathname]);

    return (
        <div className="cb-cursor" ref={cursorRef} aria-hidden="true">
            <div className="cb-cursor-text" ref={textRef} />
        </div>
    );
}

