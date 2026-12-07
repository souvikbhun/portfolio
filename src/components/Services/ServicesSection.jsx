import { useEffect, useRef } from 'react';
import 'bootstrap/js/dist/collapse';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES_DATA } from '../../data/portfolioContent';
import SectionHeader from '../common/SectionHeader';
import './ServicesSection.css';

export default function ServicesSection() {
    const accordionRef = useRef(null);

    useEffect(() => {
        const el = accordionRef.current;
        if (!el) return undefined;

        const handleCollapseChange = () => {
            ScrollTrigger.refresh();
        };

        el.addEventListener('shown.bs.collapse', handleCollapseChange);
        el.addEventListener('hidden.bs.collapse', handleCollapseChange);

        return () => {
            el.removeEventListener('shown.bs.collapse', handleCollapseChange);
            el.removeEventListener('hidden.bs.collapse', handleCollapseChange);
        };
    }, []);

    return (
        <section className="section-band section-canvas" id="services">
            <div className="container">
                <div className="mb-5 reveal-up">
                    <SectionHeader
                        num="02"
                        eyebrow="Services"
                        title="TURNING IDEAS INTO INTERFACES"
                    />
                </div>

                <div className="accordion editorial-accordion reveal-up" id="servicesAccordion" ref={accordionRef}>
                    {SERVICES_DATA.map((service, idx) => {
                        const isFirst = idx === 0;
                        const headingId = `serviceHeading${service.id}`;
                        const collapseId = `serviceCollapse${service.id}`;

                        return (
                            <div className="accordion-item" key={service.id}>
                                <h3 className="accordion-header" id={headingId}>
                                    <button
                                        className={`accordion-button${isFirst ? '' : ' collapsed'}`}
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target={`#${collapseId}`}
                                        aria-expanded={isFirst ? 'true' : 'false'}
                                        aria-controls={collapseId}
                                    >
                                        <span className="service-row-left">
                                            <span className="service-index">{service.index}</span>
                                            <span className="service-name">{service.name}</span>
                                        </span>
                                        <i className="ri-arrow-right-up-line service-arrow" aria-hidden="true" />
                                    </button>
                                </h3>
                                <div
                                    id={collapseId}
                                    className={`accordion-collapse collapse${isFirst ? ' show' : ''}`}
                                    aria-labelledby={headingId}
                                    data-bs-parent="#servicesAccordion"
                                >
                                    <div className="accordion-body">
                                        <div className="service-detail-grid">
                                            <p className="service-detail-desc">{service.description}</p>
                                            <ul className="service-spec-list">
                                                {service.specs.map((spec) => (
                                                    <li key={spec}>{spec}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

