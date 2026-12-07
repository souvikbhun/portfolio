export default function SvgGooeyFilter() {
    return (
        <svg width="0" height="0" className="visually-hidden" aria-hidden="true">
            <defs>
                <filter id="buttonFilter">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
                    <feColorMatrix
                        in="blur"
                        mode="matrix"
                        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
                        result="buttonFilter"
                    />
                    <feComposite in="SourceGraphic" in2="buttonFilter" operator="atop" />
                    <feBlend in="SourceGraphic" in2="buttonFilter" />
                </filter>
            </defs>
        </svg>
    );
}

