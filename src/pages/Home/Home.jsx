import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import { useLenis } from '../../hooks/useLenis';
import HeroSection from '../../components/Hero/HeroSection';
import AboutSection from '../../components/About/AboutSection';
import ServicesSection from '../../components/Services/ServicesSection';
import SkillsSection from '../../components/Skills/SkillsSection';
import WorksSection from '../../components/Works/WorksSection';
import EducationSection from '../../components/Education/EducationSection';
import ContactSection from '../../components/Contact/ContactSection';
import CaseStudyModal from '../../components/CaseStudyModal/CaseStudyModal';
import './Home.css';

export default function Home() {
    const pageRef = useRef(null);
    const location = useLocation();
    const navigate = useNavigate();
    const { scrollToTarget } = useLenis();

    const [selectedProject, setSelectedProject] = useState(null);
    const [selectedServicePreset, setSelectedServicePreset] = useState({ value: '', nonce: 0 });
    const skipScrollResetRef = useRef(false);

    useEffect(() => {
        document.title = 'Souvik — UI/UX Designer Portfolio';
    }, []);

    useScrollAnimations(pageRef);

    // Handle hash or router state scroll/preset from archive page navigation
    useEffect(() => {
        const stateScrollTo = location.state?.scrollTo;
        const statePreset = location.state?.servicePreset;
        const hashTarget = location.hash ? location.hash.slice(1) : '';
        const targetSection = stateScrollTo || hashTarget;

        if (statePreset) {
            setSelectedServicePreset((prev) => ({ value: statePreset, nonce: prev.nonce + 1 }));
        }

        if (targetSection) {
            const hasState = Boolean(location.state);
            const timer = setTimeout(() => {
                const targetId = targetSection === 'top' ? '#top' : `#${targetSection}`;
                const targetEl = document.querySelector(targetId);
                if (targetEl) {
                    scrollToTarget(targetEl, {
                        offset: targetId === '#top' ? 0 : -72,
                        duration: 1.15,
                    });
                }
                if (hasState) {
                    skipScrollResetRef.current = true;
                    navigate(location.pathname, { replace: true, state: null });
                }
            }, 80);

            return () => clearTimeout(timer);
        }

        if (skipScrollResetRef.current) {
            skipScrollResetRef.current = false;
            return undefined;
        }

        scrollToTarget(0, { immediate: true });
        return undefined;
    }, [location.pathname, location.hash, location.state, navigate, scrollToTarget]);

    const handleDiscussProject = useCallback(
        (preset) => {
            if (preset) {
                setSelectedServicePreset((prev) => ({ value: preset, nonce: prev.nonce + 1 }));
            }
            const contactEl = document.getElementById('contact');
            if (contactEl) {
                setTimeout(() => {
                    scrollToTarget(contactEl, { offset: -72, duration: 1.15 });
                }, 220);
            }
        },
        [scrollToTarget]
    );

    return (
        <>
            <main className="main" role="main" ref={pageRef}>
                <HeroSection />
                <AboutSection />
                <ServicesSection />
                <SkillsSection />
                <WorksSection onSelectProject={setSelectedProject} />
                <EducationSection />
                <ContactSection selectedServicePreset={selectedServicePreset} />
            </main>

            <CaseStudyModal
                project={selectedProject}
                mode="image"
                onClose={() => setSelectedProject(null)}
                onDiscussProject={handleDiscussProject}
            />
        </>
    );
}

