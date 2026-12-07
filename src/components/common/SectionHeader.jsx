export default function SectionHeader({
    num,
    eyebrow,
    title,
    as = 'h2',
    titleClassName = 'section-title',
    isDark = false,
    eyebrowClassName = '',
}) {
    const HeadingTag = as;
    const eyebrowClasses = [
        'section-eyebrow',
        isDark ? 'is-dark' : '',
        eyebrowClassName,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div>
            <span className={eyebrowClasses}>
                <span className="eyebrow-num">{num}</span>
                {eyebrow}
            </span>
            {title && (
                <HeadingTag className={titleClassName} data-cursor="-opaque">
                    {title}
                </HeadingTag>
            )}
        </div>
    );
}

