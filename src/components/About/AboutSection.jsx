import { GooeyButton } from '../common/Button';
import { DISCIPLINE_MARQUEE_WORDS } from '../../data/portfolioContent';
import { useLenis } from '../../hooks/useLenis';
import './AboutSection.css';

export default function AboutSection() {
    const { scrollToTarget } = useLenis();

    const handleWorksScroll = (e) => {
        e.preventDefault();
        const el = document.querySelector('#works');
        if (el) {
            scrollToTarget(el, { offset: -72, duration: 1.15 });
        }
    };

    return (
        <section className="section-band section-surface" id="about">
            <div className="container">
                <div className="row">
                    <div className="col-md-6">
                        <div className="reveal-up">
                            <span className="section-eyebrow">
                                <span className="eyebrow-num">01</span>About Me
                            </span>
                            <h2 className="about-giant-title" data-cursor="-opaque">
                                I CRAFT WONDERFUL
                                <br />
                                DIGITAL EXPERIENCES
                                <br />
                                FOR BRANDS
                            </h2>
                            <div className="text-end">
                                <div className="about-arrow-wrap" aria-hidden="true">
                                    <svg id="Layer_1" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            className="path-svg"
                                            d="m80.4 72.3c-6-2.6-11.9-5.5-17.6-8.7-21.1-12.1-39.7-29.7-48.2-53 .6 1.7.8 3.5 1.4 5.1 2.4 6.5 5.6 12.7 9.5 18.5 12.4 18.3 30.7 31.2 50.4 40.6-.5 0-.9 0-1.4 0-3.9 0-7.8 0-11.7-.1.5 0 .8 5.1 1.4 5.1 4.4.1 8.8.2 13.2.1 2.2 0 4.4.1 6.6-.2 1.1-.1 1.4-.6 1.4-1.3 0 .1.1.1.1.2 0-.2-.1-.3-.1-.5s-.1-.3-.1-.5c-.3-1.3-.5-2.9-1.1-4.1 0-.1-.1-.2-.1-.3-.9-1.6-2.7-3.1-3.8-4.6-2.4-3.2-4.5-6.6-6.2-10.3.7 1.6.6 3.5 1.4 5.1 1.3 2.8 2.8 5.5 4.6 8-.1.4.1.7.3.9zm1.7 2.2s.1.1.1.1h-.1s0 0 0-.1z"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6 mt-auto">
                        <div className="about-content-row reveal-up">
                            <div className="about-copy">
                                <p>
                                    I’m a passionate UX/UI designer dedicated to creating digital experiences that are not only visually engaging but also intuitive and purposeful. For me, design isn’t just about aesthetics—it’s about solving problems, simplifying interactions, and making technology feel human.
                                </p>
                                <p>
                                    With a keen eye for detail and a love for clean, modern interfaces, I strive to craft designs that balance creativity, usability, and functionality. Every pixel I place has a reason, and every layout I build tells a story of thoughtful design.
                                </p>
                                <p>
                                    <strong>My goal is simple:</strong> To transform ideas into meaningful user experiences that leave a lasting impression.
                                </p>

                                <div className="mt-lg-3">
                                    <GooeyButton
                                        label="Selected Works"
                                        variant="dark"
                                        href="#works"
                                        onClick={handleWorksScroll}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Monochrome Editorial Capabilities Strip */}
                <div className="brands-strip reveal-up" aria-label="Core Design Focus">
                    <div className="brands-strip-label">
                        <h5>Worked Across Disciplines</h5>
                    </div>
                    <div className="brands-marquee">
                        <div className="brands-track">
                            {DISCIPLINE_MARQUEE_WORDS.map((word) => (
                                <span key={word} className="brand-discipline-word">
                                    {word}
                                </span>
                            ))}
                            {/* Seamless loop */}
                            {DISCIPLINE_MARQUEE_WORDS.map((word) => (
                                <span key={`${word}-dup`} className="brand-discipline-word" aria-hidden="true">
                                    {word}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

