import { resolveAsset } from '../../utils/assets';
import './ProjectCard.css';

export default function ProjectCard({
    project,
    variant = 'featured',
    isActive = false,
    onSelect,
    onActivate,
}) {
    const isCompact = variant === 'compact';

    const handleCardKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
        }
    };

    const handleLiveLinkClick = (e) => {
        e.stopPropagation();
    };

    const handleLiveLinkKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.stopPropagation();
        }
    };

    const liveAction = project.liveUrl ? (
        <a
            href={project.liveUrl}
            className="work-arrow-btn"
            data-live-link
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.title} live website`}
            title="Visit Live Website"
            data-cursor-text="Live"
            onClick={handleLiveLinkClick}
            onKeyDown={handleLiveLinkKeyDown}
        >
            <i className="ri-arrow-right-up-line" aria-hidden="true" />
        </a>
    ) : (
        <span className="work-arrow-btn" aria-hidden="true">
            <i className="ri-arrow-right-up-line" />
        </span>
    );

    const cardClasses = isCompact
        ? `work-card work-card--compact${isActive ? ' is-active' : ''}`
        : `work-card${project.featuredWide ? ' is-wide' : ''} reveal-up`;

    return (
        <article
            className={cardClasses}
            data-case-id={project.id}
            tabIndex={0}
            role="button"
            aria-label={`Inspect ${project.title} case study`}
            data-cursor-text="View"
            onClick={() => onSelect(project)}
            onKeyDown={handleCardKeyDown}
            onMouseEnter={isCompact && onActivate ? () => onActivate(project.id) : undefined}
            onFocus={isCompact && onActivate ? () => onActivate(project.id) : undefined}
        >
            <div className="work-media">
                <img
                    src={resolveAsset(project.image)}
                    alt={isCompact ? project.title : `${project.title} Case Study`}
                    loading={isCompact ? 'lazy' : undefined}
                />
            </div>

            {isCompact ? (
                <div className="work-post-bar">
                    <div>
                        <div className="work-compact-top mb-2">
                            <span className="work-compact-num">{project.num}</span>
                            <span className="work-compact-year">{project.year}</span>
                        </div>
                        <h2 className="work-post-title mb-2">{project.title}</h2>
                        <p className="work-compact-summary">{project.summary}</p>
                    </div>

                    <div className="work-post-meta">
                        <div className="work-cat-list">
                            {project.tags.map((tag) => (
                                <span key={tag}>{tag}</span>
                            ))}
                        </div>
                        {liveAction}
                    </div>
                </div>
            ) : (
                <div className="work-post-bar">
                    <h3 className="work-post-title">{project.title}</h3>
                    <div className="work-post-meta">
                        <div className="work-cat-list">
                            {project.tags.map((tag) => (
                                <span key={tag}>{tag}</span>
                            ))}
                        </div>
                        {liveAction}
                    </div>
                </div>
            )}
        </article>
    );
}

