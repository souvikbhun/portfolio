import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { NAV_ITEMS, MOBILE_NAV_ITEMS, SOCIAL_LINKS } from '../../data/portfolioContent';
import { useLenis } from '../../hooks/useLenis';
import { useTheme } from '../../hooks/useTheme';
import { resolveAsset } from '../../utils/assets';
import './Header.css';

const SECTION_IDS = ['top', 'about', 'services', 'skills', 'works', 'education', 'contact'];

export default function Header() {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const { scrollToTarget, stop, start } = useLenis();
    const { isDark, isTransitioning, toggleTheme } = useTheme();

    const isHomePage = pathname === '/';
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState(isHomePage ? '' : 'works');

    const logoSrc = resolveAsset('img/sb-logo.png');

    // Sticky scrolled header class
    useEffect(() => {
        const updateHeaderScroll = () => {
            setIsScrolled(window.scrollY > 36);
        };
        window.addEventListener('scroll', updateHeaderScroll, { passive: true });
        updateHeaderScroll();
        return () => window.removeEventListener('scroll', updateHeaderScroll);
    }, []);

    // Scroll-spy on Home page
    useEffect(() => {
        if (!isHomePage) {
            setActiveSection('works');
            return undefined;
        }

        setActiveSection('top');
        const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
        if (!('IntersectionObserver' in window) || !sections.length) return undefined;

        const visibleSections = new Set();
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        visibleSections.add(entry.target.id);
                    } else {
                        visibleSections.delete(entry.target.id);
                    }
                });

                const current = SECTION_IDS.find((id) => visibleSections.has(id));
                if (current) {
                    setActiveSection(current);
                }
            },
            { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
        );

        sections.forEach((sec) => observer.observe(sec));
        return () => observer.disconnect();
    }, [isHomePage]);

    const openOverlay = useCallback(() => {
        setIsMobileOpen(true);
        document.body.style.overflow = 'hidden';
        stop();
    }, [stop]);

    const closeOverlay = useCallback(() => {
        setIsMobileOpen(false);
        document.body.style.overflow = '';
        start();
    }, [start]);

    // Close mobile overlay on route changes (e.g., browser back/forward)
    useEffect(() => {
        if (isMobileOpen) {
            closeOverlay();
        }
    }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

    // Escape key & desktop resize close mobile overlay
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isMobileOpen) {
                closeOverlay();
            }
        };
        const handleResize = () => {
            if (window.innerWidth >= 992 && isMobileOpen) {
                closeOverlay();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        window.addEventListener('resize', handleResize);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('resize', handleResize);
        };
    }, [isMobileOpen, closeOverlay]);

    // Ensure body overflow is restored if header unmounts
    useEffect(() => {
        return () => {
            document.body.style.overflow = '';
        };
    }, []);

    const handleSectionClick = (e, sectionId) => {
        e.preventDefault();
        closeOverlay();

        if (isHomePage) {
            const targetId = sectionId === 'top' ? '#top' : `#${sectionId}`;
            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;
            const offset = targetId === '#top' ? 0 : -72;
            scrollToTarget(targetEl, { offset, duration: 1.15 });
        } else {
            navigate('/', { state: { scrollTo: sectionId } });
        }
    };

    const handleBrandClick = (e) => {
        if (isHomePage) {
            e.preventDefault();
            closeOverlay();
            const targetEl = document.querySelector('#top');
            if (targetEl) {
                scrollToTarget(targetEl, { offset: 0, duration: 1.15 });
            }
        } else {
            closeOverlay();
        }
    };

    return (
        <>
            <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`} id="siteHeader">
                <div className="container">
                    <div className="header-bar">
                        {/* Brand Mark */}
                        <Link
                            to={isHomePage ? '#top' : '/'}
                            className="brand-mark"
                            aria-label="Souvik Portfolio Home"
                            data-cursor="-opaque"
                            onClick={handleBrandClick}
                        >
                            <img
                                src={logoSrc}
                                alt="SB — UI/UX Designer"
                                className="brand-logo-img"
                                width="134"
                                height="44"
                            />
                        </Link>

                        {/* Desktop Editorial Navigation & Theme Toggle */}
                        <div className="header-actions">
                            <nav className="site-nav" aria-label="Primary Navigation">
                                <ul className="nav-list">
                                    {NAV_ITEMS.map((item) => {
                                        const isWorksOnArchive = !isHomePage && item.section === 'works';
                                        const isActive = isHomePage
                                            ? activeSection === item.section
                                            : isWorksOnArchive;

                                        if (isWorksOnArchive) {
                                            return (
                                                <li key={item.section}>
                                                    <Link
                                                        to="/projects"
                                                        className={`nav-link-item${isActive ? ' is-active' : ''}`}
                                                        data-section={item.section}
                                                    >
                                                        {item.label}
                                                    </Link>
                                                </li>
                                            );
                                        }

                                        return (
                                            <li key={item.section}>
                                                <a
                                                    href={isHomePage ? item.hash : `/${item.hash}`}
                                                    className={`nav-link-item${isActive ? ' is-active' : ''}`}
                                                    data-section={item.section}
                                                    onClick={(e) => handleSectionClick(e, item.section)}
                                                >
                                                    {item.label}
                                                </a>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </nav>

                            <button
                                type="button"
                                className={`theme-toggle-btn${isDark ? ' is-dark' : ''}`}
                                id="themeToggleBtn"
                                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                                aria-pressed={isDark}
                                disabled={isTransitioning}
                                data-cursor="-opaque"
                                onClick={(e) => toggleTheme(e)}
                            >
                                <i
                                    className={isDark ? 'ri-sun-line' : 'ri-moon-clear-line'}
                                    aria-hidden="true"
                                />
                                <span className="theme-toggle-label">
                                    {isDark ? 'Light' : 'Dark'}
                                </span>
                            </button>

                            {/* Mobile Menu Trigger */}
                            <button
                                type="button"
                                className="nav-toggle"
                                id="navToggle"
                                aria-label="Open navigation menu"
                                aria-expanded={isMobileOpen}
                                aria-controls="mobileNavOverlay"
                                onClick={openOverlay}
                            >
                                <span className="nav-toggle-label">Menu</span>
                                <span className="nav-toggle-lines" aria-hidden="true">
                                    <span className="toggle-line" />
                                    <span className="toggle-line" />
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Full-Screen Editorial Mobile Navigation Overlay */}
            <div
                className={`mobile-nav-overlay${isMobileOpen ? ' is-open' : ''}`}
                id="mobileNavOverlay"
                aria-label="Mobile Navigation"
                aria-hidden={!isMobileOpen}
            >
                <div className="container h-100 d-flex flex-column justify-content-between py-4">
                    <div className="mobile-overlay-head">
                        <span className="brand-mark">
                            <img
                                src={logoSrc}
                                alt="SB — UI/UX Designer"
                                className="brand-logo-img is-inverted"
                                width="122"
                                height="40"
                            />
                        </span>
                        <button
                            type="button"
                            className="overlay-close-btn"
                            id="mobileNavClose"
                            aria-label="Close navigation menu"
                            onClick={closeOverlay}
                        >
                            <span>Close</span>
                            <i className="ri-close-line" aria-hidden="true" />
                        </button>
                    </div>

                    <ul className="mobile-overlay-list">
                        {MOBILE_NAV_ITEMS.map((item) => {
                            if (item.toProjects) {
                                return (
                                    <li key={item.section}>
                                        <Link
                                            to="/projects"
                                            className={`mobile-nav-link${!isHomePage ? ' is-active' : ''}`}
                                            data-section={item.section}
                                            onClick={closeOverlay}
                                        >
                                            <span>{item.num}</span>
                                            {item.label}
                                        </Link>
                                    </li>
                                );
                            }

                            if (item.toHome) {
                                return (
                                    <li key={item.section}>
                                        {isHomePage ? (
                                            <a
                                                href="#top"
                                                className={`mobile-nav-link${activeSection === 'top' ? ' is-active' : ''}`}
                                                data-section={item.section}
                                                onClick={(e) => handleSectionClick(e, 'top')}
                                            >
                                                <span>{item.num}</span>
                                                {item.label}
                                            </a>
                                        ) : (
                                            <Link
                                                to="/"
                                                className="mobile-nav-link"
                                                data-section={item.section}
                                                onClick={closeOverlay}
                                            >
                                                <span>{item.num}</span>
                                                {item.label}
                                            </Link>
                                        )}
                                    </li>
                                );
                            }

                            const isActive = isHomePage && activeSection === item.section;
                            return (
                                <li key={item.section}>
                                    <a
                                        href={isHomePage ? item.hash : `/${item.hash}`}
                                        className={`mobile-nav-link${isActive ? ' is-active' : ''}`}
                                        data-section={item.section}
                                        onClick={(e) => handleSectionClick(e, item.section)}
                                    >
                                        <span>{item.num}</span>
                                        {item.label}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="mobile-overlay-foot">
                        <a href="mailto:bhuniasouvik01@gmail.com" className="overlay-email">
                            bhuniasouvik01@gmail.com
                        </a>
                        <div className="overlay-socials">
                            {SOCIAL_LINKS.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                >
                                    {s.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

