import { useState, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILLS_DATA, SKILL_FILTERS } from '../../data/portfolioContent';
import SectionHeader from '../common/SectionHeader';
import SkillIcon from './SkillIcon';
import './SkillsSection.css';

export default function SkillsSection() {
    const [activeFilter, setActiveFilter] = useState('all');

    const visibleIds = SKILLS_DATA.filter((skill) => {
        if (activeFilter === 'all') return true;
        return skill.categories.split(' ').includes(activeFilter);
    }).map((skill) => skill.id);

    const lastVisibleId =
        visibleIds.length % 2 === 1 ? visibleIds[visibleIds.length - 1] : null;

    useEffect(() => {
        const rafId = requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });
        return () => cancelAnimationFrame(rafId);
    }, [activeFilter]);

    return (
        <section className="section-band section-surface" id="skills">
            <div className="container">
                <div className="skills-header-row reveal-up">
                    <SectionHeader
                        num="03"
                        eyebrow="Tools & Stack"
                        title="TOOLS FOR MY CREATIVE WORK"
                    />

                    <div className="skill-filter-tabs" role="tablist" aria-label="Filter skills by discipline">
                        {SKILL_FILTERS.map((tab) => {
                            const isActive = activeFilter === tab.key;
                            return (
                                <button
                                    key={tab.key}
                                    type="button"
                                    className={`skill-tab-btn${isActive ? ' is-active' : ''}`}
                                    data-skill-filter={tab.key}
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveFilter(tab.key)}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="skills-spec-grid reveal-up" id="skillsGrid">
                    {SKILLS_DATA.map((skill) => {
                        const isVisible = visibleIds.includes(skill.id);
                        const isSpanFull = skill.id === lastVisibleId;
                        const rowClasses = [
                            'skill-spec-row',
                            skill.hasBottomBorder ? 'border-bottom' : '',
                            !isVisible ? 'is-hidden' : '',
                            isSpanFull ? 'is-span-full' : '',
                        ]
                            .filter(Boolean)
                            .join(' ');

                        return (
                            <div key={skill.id} className={rowClasses} data-skill-cat={skill.categories}>
                                <div className="skill-spec-left">
                                    <span className="skill-icon-mark" aria-hidden="true">
                                        <SkillIcon skill={skill} />
                                    </span>
                                    <div className="skill-spec-text">
                                        <h3>{skill.title}</h3>
                                        <p>{skill.description}</p>
                                    </div>
                                </div>
                                <span className="skill-spec-scope">{skill.scope}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

