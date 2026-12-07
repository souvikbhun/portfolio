import { Link, useNavigate } from 'react-router-dom';
import { useLenis } from '../../hooks/useLenis';
import { resolveAsset } from '../../utils/assets';
import './Footer.css';

export default function Footer({ variant = 'home' }) {
    const isHome = variant === 'home';
    const { scrollToTarget } = useLenis();
    const navigate = useNavigate();
    const logoSrc = resolveAsset('img/sb-logo.png');
    const year = new Date().getFullYear();

    const handleSectionLink = (e, sectionId) => {
        e.preventDefault();
        if (isHome) {
            const targetId = sectionId === 'top' ? '#top' : `#${sectionId}`;
            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;
            scrollToTarget(targetEl, { offset: targetId === '#top' ? 0 : -72, duration: 1.15 });
        } else {
            navigate('/', { state: { scrollTo: sectionId } });
        }
    };

    return (
        <footer className="footer-personal">
            <div className="links">
                <ul>
                    <li>
                        {isHome ? (
                            <a href="#top" onClick={(e) => handleSectionLink(e, 'top')}>
                                Home
                            </a>
                        ) : (
                            <Link to="/">Home</Link>
                        )}
                    </li>
                    <li>
                        <a href={isHome ? '#about' : '/#about'} onClick={(e) => handleSectionLink(e, 'about')}>
                            About
                        </a>
                    </li>
                    <li>
                        <a href={isHome ? '#services' : '/#services'} onClick={(e) => handleSectionLink(e, 'services')}>
                            Services
                        </a>
                    </li>
                    <li>
                        {isHome ? (
                            <a href="#works" onClick={(e) => handleSectionLink(e, 'works')}>
                                Works
                            </a>
                        ) : (
                            <Link to="/projects">Works</Link>
                        )}
                    </li>
                    <li>
                        <a href={isHome ? '#contact' : '/#contact'} onClick={(e) => handleSectionLink(e, 'contact')}>
                            Contact
                        </a>
                    </li>
                </ul>
            </div>

            {isHome ? (
                <a
                    href="#top"
                    className="brand-mark justify-content-center"
                    aria-label="Back to top"
                    onClick={(e) => handleSectionLink(e, 'top')}
                >
                    <img
                        src={logoSrc}
                        alt="SB — UI/UX Designer"
                        className="brand-logo-img brand-logo-img--footer"
                        width="104"
                        height="34"
                    />
                </a>
            ) : (
                <Link to="/" className="brand-mark justify-content-center" aria-label="Back to home">
                    <img
                        src={logoSrc}
                        alt="SB — UI/UX Designer"
                        className="brand-logo-img brand-logo-img--footer"
                        width="104"
                        height="34"
                    />
                </Link>
            )}

            <div className="copyright">
                <p>
                    &copy; {year}{' '}
                    <a href={isHome ? '#about' : '/#about'} onClick={(e) => handleSectionLink(e, 'about')}>
                        Souvik
                    </a>
                    . Designed with craft in Kolkata.
                </p>
            </div>
        </footer>
    );
}

