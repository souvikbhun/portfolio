import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_PROJECTS, PROJECT_FILTERS } from '../../data/projects';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import { useLenis } from '../../hooks/useLenis';
import SectionHeader from '../../components/common/SectionHeader';
import { GooeyButton } from '../../components/common/Button';
import ProjectCard from '../../components/Works/ProjectCard';
import Footer from '../../components/Footer/Footer';
import CaseStudyModal from '../../components/CaseStudyModal/CaseStudyModal';
import '../../components/Skills/SkillsSection.css';
import '../../components/Contact/ContactSection.css';
import './Projects.css';

export default function Projects() {
    const pageRef = useRef(null);
    const navigate = useNavigate();
    const { scrollToTarget } = useLenis();

    const [activeFilter, setActiveFilter] = useState('all');
    const [activeCardId, setActiveCardId] = useState(PORTFOLIO_PROJECTS[0]?.id || null);
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
        document.title = 'All Projects — Souvik UI/UX Designer Portfolio';
        scrollToTarget(0, { immediate: true });
    }, [scrollToTarget]);

    useScrollAnimations(pageRef);

    const visibleProjects = PORTFOLIO_PROJECTS.filter((proj) => {
        if (activeFilter === 'all') return true;
        return proj.catKey.split(' ').includes(activeFilter);
    });

    const visibleIds = new Set(visibleProjects.map((p) => p.id));
    const visibleCount = visibleProjects.length;

    const handleFilterSelect = (filterKey) => {
        setActiveFilter(filterKey);
        const firstMatch = PORTFOLIO_PROJECTS.find((proj) => {
            if (filterKey === 'all') return true;
            return proj.catKey.split(' ').includes(filterKey);
        });
        setActiveCardId(firstMatch ? firstMatch.id : null);
    };

    useEffect(() => {
        const rafId = requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });
        return () => cancelAnimationFrame(rafId);
    }, [activeFilter]);

    const handleBackToWorks = (e) => {
        e.preventDefault();
        navigate('/', { state: { scrollTo: 'works' } });
    };

    const handleContactClick = (e) => {
        e.preventDefault();
        navigate('/', { state: { scrollTo: 'contact' } });
    };

    const handleDiscussProject = (preset) => {
        navigate('/', { state: { scrollTo: 'contact', servicePreset: preset } });
    };

    return (
        <>
            <main className="main" role="main" ref={pageRef}>
                {/* ==================================================================
                     ALL PROJECTS ARCHIVE HEADER
                     ================================================================== */}
                <section className="projects-archive-hero">
                    <div className="container">
                        <div className="projects-archive-meta reveal-up">
                            <SectionHeader
                                num="04"
                                eyebrow="All Projects Archive"
                                title="COMPLETE PROJECT SHOWCASE"
                                as="h1"
                            />

                            <GooeyButton
                                label="Back to Home"
                                variant="dark"
                                href="/#works"
                                onClick={handleBackToWorks}
                            />
                        </div>
                    </div>
                </section>

                {/* ==================================================================
                     PROJECTS GRID (row > col-md-4 — 22 Projects)
                     ================================================================== */}
                <section className="section-band section-surface" id="all-projects">
                    <div className="container">
                        <div className="projects-filter-bar reveal-up">
                            <div
                                className="skill-filter-tabs"
                                role="tablist"
                                aria-label="Filter projects by category"
                            >
                                {PROJECT_FILTERS.map((tab) => {
                                    const isSelected = activeFilter === tab.key;
                                    return (
                                        <button
                                            key={tab.key}
                                            type="button"
                                            className={`skill-tab-btn${isSelected ? ' is-active' : ''}`}
                                            data-project-filter={tab.key}
                                            role="tab"
                                            aria-selected={isSelected}
                                            onClick={() => handleFilterSelect(tab.key)}
                                        >
                                            {tab.label}
                                        </button>
                                    );
                                })}
                            </div>

                            <span className="projects-count-label" id="projectsCountLabel">
                                Showing {visibleCount} Project{visibleCount === 1 ? '' : 's'}
                            </span>
                        </div>

                        <div className="row g-4 reveal-up" id="projectsGrid">
                            {PORTFOLIO_PROJECTS.map((proj) => {
                                const isVisible = visibleIds.has(proj.id);
                                return (
                                    <div
                                        key={proj.id}
                                        className={`col-md-4 project-grid-col${!isVisible ? ' is-hidden' : ''}`}
                                        data-project-cat={proj.catKey}
                                    >
                                        <ProjectCard
                                            project={proj}
                                            variant="compact"
                                            isActive={activeCardId === proj.id}
                                            onSelect={setSelectedProject}
                                            onActivate={setActiveCardId}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ==================================================================
                     CLOSING CTA & FOOTER
                     ================================================================== */}
                <section className="next-page-dark">
                    <div className="container">
                        <div className="next-page-top reveal-up">
                            <div>
                                <span className="section-eyebrow is-dark">
                                    <span className="eyebrow-num">06</span>Start a Project
                                </span>
                                <h2 className="next-page-title" data-cursor="-opaque">
                                    HAVE AN IDEA? <br /> LET’S TALK!
                                </h2>
                            </div>

                            <GooeyButton
                                label="Contact Me"
                                variant="light"
                                href="/#contact"
                                onClick={handleContactClick}
                            />
                        </div>

                        <Footer variant="projects" />
                    </div>
                </section>
            </main>

            <CaseStudyModal
                project={selectedProject}
                mode="swiper"
                onClose={() => setSelectedProject(null)}
                onDiscussProject={handleDiscussProject}
            />
        </>
    );
}

