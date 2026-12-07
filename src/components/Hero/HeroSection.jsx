import { GooeyButton, OutlineEditorialButton } from '../common/Button';
import { SOCIAL_LINKS } from '../../data/portfolioContent';
import { useLenis } from '../../hooks/useLenis';
import { resolveAsset } from '../../utils/assets';
import './HeroSection.css';

export default function HeroSection() {
    const { scrollToTarget } = useLenis();
    const heroImg = resolveAsset('img/hero-img.PNG');

    const handleSmoothScroll = (e, selector) => {
        e.preventDefault();
        const el = document.querySelector(selector);
        if (el) {
            scrollToTarget(el, { offset: -72, duration: 1.15 });
        }
    };

    return (
        <section className="hero-personal" id="top">
            {/* Ambient Corner Rings (Hero Decorative Accents) */}
            <span className="hero-corner-arc hero-corner-arc--tl" aria-hidden="true" />
            <span className="hero-corner-arc hero-corner-arc--br" aria-hidden="true" />

            {/* Left Vertical Editorial Rail */}
            <div className="hero-side-rail hero-reveal" aria-hidden="true">
                <span className="hero-rail-dot" />
                <span className="hero-rail-line" />
                <span className="hero-rail-text">DESIGN &bull; INNOVATE &bull; INSPIRE</span>
            </div>

            <div className="container hero-inner">
                <div className="hero-stage">
                    {/* Diagonal Orbital Ring + Sparkle + Dot */}
                    <svg
                        className="hero-orbit-svg hero-reveal"
                        viewBox="0 0 680 320"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                    >
                        <defs>
                            <linearGradient id="heroOrbitGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#B3DE4F" stopOpacity="0.75" />
                                <stop offset="50%" stopColor="#B3DE4F" stopOpacity="0.22" />
                                <stop offset="100%" stopColor="#B3DE4F" stopOpacity="0.85" />
                            </linearGradient>
                        </defs>
                        <ellipse
                            cx="340"
                            cy="160"
                            rx="310"
                            ry="96"
                            transform="rotate(-17 340 160)"
                            stroke="url(#heroOrbitGrad)"
                            strokeWidth="1.4"
                        />
                        <path
                            className="hero-orbit-spark"
                            d="M518 32L521.2 42.8L532 46L521.2 49.2L518 60L514.8 49.2L504 46L514.8 42.8L518 32Z"
                            fill="#A9DC34"
                        />
                        <circle className="hero-orbit-dot" cx="122" cy="244" r="4.5" fill="#A9DC34" />
                    </svg>

                    <h1 className="hero-title-lockup" aria-label="UI/UX Designer — Souvik">
                        <span className="hero-title-word hero-reveal" data-cursor="-opaque">
                            UI <span className="hero-slash">/</span> UX
                        </span>
                        <span className="hero-portrait-frame hero-reveal" data-cursor="-opaque">
                            <span className="hero-portrait-glow" aria-hidden="true" />
                            <span className="hero-portrait-pill">
                                <img
                                    src={heroImg}
                                    alt="Souvik — UI/UX Designer Portrait"
                                    width="667"
                                    height="917"
                                />
                            </span>
                        </span>
                        <span className="hero-title-word is-accent hero-reveal" data-cursor="-opaque">
                            DESIGNER
                        </span>
                    </h1>
                </div>

                <div className="hero-intro-block hero-reveal">
                    <p className="hero-greeting hero-greeting-framed">Hey there, I’m Souvik</p>
                    <p className="hero-lead">
                        Passionate about crafting intuitive, accessible, and delightful digital experiences that solve real-world problems and empower brand growth.
                    </p>

                    <div className="hero-cta-group">
                        <GooeyButton
                            label="Explore Works"
                            variant="dark"
                            href="#works"
                            onClick={(e) => handleSmoothScroll(e, '#works')}
                        />

                        <OutlineEditorialButton
                            href="#contact"
                            label="Let's Talk"
                            iconClass="ri-mail-send-line"
                            onClick={(e) => handleSmoothScroll(e, '#contact')}
                        />
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="hero-bottom-bar hero-reveal">
                    <a
                        href="#about"
                        className="hero-scroll-btn"
                        data-cursor-text="Scroll"
                        onClick={(e) => handleSmoothScroll(e, '#about')}
                    >
                        <span className="hero-scroll-circle" aria-hidden="true">
                            <i className="ri-arrow-down-line" />
                        </span>
                        <span>Scroll Down</span>
                    </a>

                    <div className="hero-disciplines" aria-label="Core Focus Areas">
                        <span>
                            <strong>01 /</strong> Product UI/UX
                        </span>
                        <span>
                            <strong>02 /</strong> Design Systems
                        </span>
                        <span>
                            <strong>03 /</strong> Interactive Front-End
                        </span>
                    </div>

                    <div className="hero-socials" aria-label="Social Links">
                        {SOCIAL_LINKS.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-pill-icon"
                                aria-label={item.label}
                            >
                                <i className={item.iconClass} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

