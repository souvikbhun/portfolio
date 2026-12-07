import { FEATURED_PROJECTS, PORTFOLIO_PROJECTS } from '../../data/projects';
import SectionHeader from '../common/SectionHeader';
import { GooeyButton } from '../common/Button';
import ProjectCard from './ProjectCard';
import './WorksSection.css';

export default function WorksSection({ onSelectProject }) {
    return (
        <section className="section-band section-canvas" id="works">
            <div className="container">
                <div className="projects-header reveal-up">
                    <SectionHeader
                        num="04"
                        eyebrow="Selected Works"
                        title="PORTFOLIO SHOWCASE"
                    />
                    <p className="section-lead projects-header-lead mb-0">
                        Selected case studies across digital product design, responsive front-end systems, and brand-led e-commerce.
                    </p>
                </div>

                <div className="works-editorial-grid">
                    {FEATURED_PROJECTS.map((proj) => (
                        <ProjectCard
                            key={proj.id}
                            project={proj}
                            variant="featured"
                            onSelect={onSelectProject}
                        />
                    ))}
                </div>

                <div className="works-archive-cta reveal-up">
                    <GooeyButton
                        label={`View All ${PORTFOLIO_PROJECTS.length} Projects`}
                        variant="dark"
                        to="/projects"
                    />
                </div>
            </div>
        </section>
    );
}

