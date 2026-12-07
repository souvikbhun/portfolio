import { EDUCATION_TIMELINE } from '../../data/portfolioContent';
import { useLenis } from '../../hooks/useLenis';
import { resolveAsset } from '../../utils/assets';
import SectionHeader from '../common/SectionHeader';
import { GooeyButton } from '../common/Button';
import './EducationSection.css';

export default function EducationSection() {
    const { scrollToTarget } = useLenis();
    const profileImg = resolveAsset('img/education-profile.jpg');

    const handleContactScroll = (e) => {
        e.preventDefault();
        const el = document.querySelector('#contact');
        if (el) {
            scrollToTarget(el, { offset: -72, duration: 1.15 });
        }
    };

    return (
        <section className="section-band section-surface" id="education">
            <div className="container">
                <div className="row g-5 align-items-center justify-content-between">
                    <div className="col-lg-4 reveal-up">
                        <div className="education-photo-frame">
                            <img
                                src={profileImg}
                                alt="Souvik — Portrait"
                                className="parallax-img"
                                width="667"
                                height="1000"
                                data-cursor="-opaque"
                            />
                        </div>
                    </div>

                    <div className="col-lg-7 reveal-up">
                        <SectionHeader
                            num="05"
                            eyebrow="Education"
                            title="LEARNING PATH"
                        />

                        <div className="education-timeline">
                            {EDUCATION_TIMELINE.map((item) => (
                                <div className="award-item" key={item.institution} data-cursor="-opaque">
                                    <div className="award-date">{item.period}</div>
                                    <div className="award-details">
                                        <h3>{item.institution}</h3>
                                        <p>{item.degree}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <GooeyButton
                            label="Let's talk!"
                            variant="dark"
                            href="#contact"
                            onClick={handleContactScroll}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

