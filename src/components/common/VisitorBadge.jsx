import { useState, useEffect, useRef } from 'react';
import './VisitorBadge.css';

const SESSION_KEY = 'sb_portfolio_visit_counted';
let inflightVisitPromise = null;

async function fetchOrIncrementVisitors() {
    if (inflightVisitPromise) {
        return inflightVisitPromise;
    }

    inflightVisitPromise = (async () => {
        let alreadyCounted = false;
        try {
            alreadyCounted = window.sessionStorage.getItem(SESSION_KEY) === '1';
        } catch {
            alreadyCounted = false;
        }

        const method = alreadyCounted ? 'GET' : 'POST';
        const response = await fetch('/api/visitors', {
            method,
            headers: { Accept: 'application/json' },
            cache: 'no-store',
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data?.ok || typeof data.count !== 'number') {
            throw new Error('Failed to load visitor count');
        }

        if (!alreadyCounted) {
            try {
                window.sessionStorage.setItem(SESSION_KEY, '1');
            } catch {
                // Ignore storage errors in restricted contexts
            }
        }

        return data.count;
    })();

    try {
        return await inflightVisitPromise;
    } finally {
        inflightVisitPromise = null;
    }
}

export default function VisitorBadge() {
    const [count, setCount] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const dockRef = useRef(null);

    useEffect(() => {
        let active = true;

        fetchOrIncrementVisitors()
            .then((nextCount) => {
                if (active) {
                    setCount(nextCount);
                }
            })
            .catch(() => {
                if (active) {
                    setCount(null);
                }
            });

        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        if (!isOpen) return undefined;

        const handlePointerDown = (e) => {
            if (dockRef.current && !dockRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    const formattedCount =
        typeof count === 'number' ? new Intl.NumberFormat('en-US').format(count) : '—';

    return (
        <div
            ref={dockRef}
            className={`visitor-dock${isOpen ? ' is-open' : ''}`}
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
            onFocus={() => setIsOpen(true)}
            onBlur={(e) => {
                if (!dockRef.current?.contains(e.relatedTarget)) {
                    setIsOpen(false);
                }
            }}
        >
            <div
                className="visitor-tooltip"
                id="visitorTooltip"
                role="status"
                aria-live="polite"
                aria-hidden={!isOpen}
            >
                <span className="visitor-tooltip-head">
                    <span className="visitor-live-dot" aria-hidden="true" />
                    Site Visitors
                </span>
                <div className="visitor-tooltip-count">{formattedCount}</div>
                <span className="visitor-tooltip-sub">
                    {count === 1 ? 'Total Visit' : 'Total Visits'}
                </span>
            </div>

            <button
                type="button"
                className="visitor-trigger-btn"
                aria-label={`Site visitors: ${formattedCount}`}
                aria-expanded={isOpen}
                aria-controls="visitorTooltip"
                data-cursor="-opaque"
                onClick={() => setIsOpen((prev) => !prev)}
            >
                <i className="ri-eye-line" aria-hidden="true" />
                <span className="visitor-trigger-dot" aria-hidden="true" />
            </button>
        </div>
    );
}
