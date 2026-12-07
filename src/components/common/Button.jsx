import { Link } from 'react-router-dom';
import './Button.css';

function ArrowIcon() {
    return (
        <span className="icon" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
                <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
            </svg>
        </span>
    );
}

export function GooeyButton({
    label,
    variant = 'dark',
    href,
    to,
    type,
    onClick,
    disabled = false,
    external = false,
    id,
    wrapperId,
    hidden = false,
    cursorOpaque = true,
    ariaLabel,
    dataBsDismiss,
}) {
    const innerContent = (
        <span className="title-btn" data-animate-text={label}>
            <span>{label}</span>
        </span>
    );

    const cursorProps = cursorOpaque ? { 'data-cursor': '-opaque' } : {};
    const dismissProps = dataBsDismiss ? { 'data-bs-dismiss': dataBsDismiss } : {};

    let control;
    if (type) {
        control = (
            <button type={type} className="button" id={id} onClick={onClick} disabled={disabled} aria-label={ariaLabel} {...cursorProps}>
                {innerContent}
            </button>
        );
    } else if (to) {
        control = (
            <Link to={to} className="button" id={id} onClick={onClick} aria-label={ariaLabel} {...cursorProps}>
                {innerContent}
            </Link>
        );
    } else {
        const externalProps = external
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {};
        control = (
            <a
                className="button"
                href={href}
                id={id}
                onClick={onClick}
                aria-label={ariaLabel}
                {...cursorProps}
                {...dismissProps}
                {...externalProps}
            >
                {innerContent}
            </a>
        );
    }

    return (
        <div
            className={`dsn-btn dsn-btn-shape btn-${variant}${disabled ? ' is-disabled' : ''}`}
            id={wrapperId}
            hidden={hidden}
        >
            {control}
            <ArrowIcon />
        </div>
    );
}

export function OutlineEditorialButton({ href, label, iconClass, onClick }) {
    return (
        <a href={href} className="btn-outline-editorial" onClick={onClick} data-cursor="-opaque">
            <span>{label}</span>
            {iconClass && <i className={iconClass} aria-hidden="true" />}
        </a>
    );
}

