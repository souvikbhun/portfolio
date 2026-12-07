import { useEffect, useRef } from 'react';
import Modal from 'bootstrap/js/dist/modal';
import Swiper from 'swiper';
import { EffectCards, Navigation, Pagination } from 'swiper/modules';
import { buildDeckSlides } from '../../data/projects';
import { useLenis } from '../../hooks/useLenis';
import { resolveAsset } from '../../utils/assets';
import { GooeyButton } from '../common/Button';
import './CaseStudyModal.css';

export default function CaseStudyModal({
    project,
    mode = 'image',
    onClose,
    onDiscussProject,
}) {
    const { stop, start } = useLenis();
    const modalRef = useRef(null);
    const bsModalRef = useRef(null);
    const swiperElRef = useRef(null);
    const swiperInstanceRef = useRef(null);
    const prevBtnRef = useRef(null);
    const nextBtnRef = useRef(null);
    const paginationRef = useRef(null);

    const projectRef = useRef(project);
    projectRef.current = project;

    const onCloseRef = useRef(onClose);
    onCloseRef.current = onClose;

    const pendingDiscussRef = useRef(null);

    // Initialize Bootstrap Modal lifecycle once
    useEffect(() => {
        const modalEl = modalRef.current;
        if (!modalEl) return undefined;

        const bsModal = new Modal(modalEl);
        bsModalRef.current = bsModal;

        const destroySwiper = () => {
            if (swiperInstanceRef.current) {
                swiperInstanceRef.current.destroy(true, true);
                swiperInstanceRef.current = null;
            }
        };

        const handleShow = () => {
            stop();
            const cursorEl = document.querySelector('.cb-cursor');
            if (cursorEl) {
                cursorEl.classList.remove('-pointer', '-text', '-opaque', '-exclusion', '-active');
            }
        };

        const handleShown = () => {
            if (mode !== 'swiper' || !swiperElRef.current || !projectRef.current) return;
            destroySwiper();

            const reduced =
                window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            swiperInstanceRef.current = new Swiper(swiperElRef.current, {
                modules: [EffectCards, Navigation, Pagination],
                effect: 'cards',
                centeredSlides: false,
                initialSlide: 0,
                grabCursor: true,
                speed: reduced ? 0 : 350,
                cardsEffect: {
                    perSlideOffset: 8,
                    perSlideRotate: 2,
                    rotate: true,
                    slideShadows: true,
                },
                navigation: {
                    prevEl: prevBtnRef.current,
                    nextEl: nextBtnRef.current,
                },
                pagination: {
                    el: paginationRef.current,
                    clickable: true,
                },
            });
        };

        const handleHidden = () => {
            destroySwiper();
            start();
            const discussCallback = pendingDiscussRef.current;
            pendingDiscussRef.current = null;

            if (onCloseRef.current) {
                onCloseRef.current();
            }
            if (discussCallback) {
                discussCallback();
            }
        };

        modalEl.addEventListener('show.bs.modal', handleShow);
        modalEl.addEventListener('shown.bs.modal', handleShown);
        modalEl.addEventListener('hidden.bs.modal', handleHidden);

        return () => {
            modalEl.removeEventListener('show.bs.modal', handleShow);
            modalEl.removeEventListener('shown.bs.modal', handleShown);
            modalEl.removeEventListener('hidden.bs.modal', handleHidden);
            destroySwiper();
            start();
            bsModal.dispose();
            bsModalRef.current = null;
        };
    }, [mode, stop, start]);

    // Show modal when a project is selected
    useEffect(() => {
        if (project && bsModalRef.current) {
            bsModalRef.current.show();
        }
    }, [project]);

    const handleDiscussClick = (e) => {
        e.preventDefault();
        const preset = project?.servicePreset || 'UI/UX Design';
        pendingDiscussRef.current = () => {
            if (onDiscussProject) {
                onDiscussProject(preset);
            }
        };
        if (bsModalRef.current) {
            bsModalRef.current.hide();
        }
    };

    const slides = project && mode === 'swiper' ? buildDeckSlides(project) : [];
    const liveUrl = (project?.liveUrl || '').trim();

    return (
        <div
            className="modal fade"
            id="caseStudyModal"
            ref={modalRef}
            tabIndex={-1}
            aria-labelledby="caseModalTitle"
            aria-hidden={project ? undefined : 'true'}
            data-lenis-prevent
        >
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content case-modal-content">
                    <div className="case-modal-header">
                        <div>
                            <span className="section-eyebrow mb-2">
                                <span className="eyebrow-num">CS</span>
                                <span id="caseModalCategory">{project?.category || 'Case Study'}</span>
                            </span>
                            <h3 className="section-title fs-2 mb-0" id="caseModalTitle">
                                {project?.title || 'Project Title'}
                            </h3>
                        </div>
                        <button
                            type="button"
                            className="btn-close mt-1"
                            data-bs-dismiss="modal"
                            aria-label="Close case study"
                        />
                    </div>

                    <div className="case-modal-body">
                        {mode === 'swiper' ? (
                            <div className="row align-items-center g-4 mb-2">
                                <div className="col-md-6">
                                    <div className="case-cards-swiper-wrap">
                                        <div
                                            key={project?.id || 'empty'}
                                            className="swiper caseCardsSwiper"
                                            id="caseModalSwiper"
                                            ref={swiperElRef}
                                            aria-label="Project preview card stack"
                                        >
                                            <div className="swiper-wrapper" id="caseModalSwiperWrapper">
                                                {slides.map((slide, index) => (
                                                    <div
                                                        key={`${project.id}-${index}`}
                                                        className={`swiper-slide case-card-slide case-card-slide--${slide.tone || 'dark'}`}
                                                    >
                                                        <div className="case-card-media">
                                                            <img
                                                                src={resolveAsset(slide.image)}
                                                                alt={slide.label}
                                                            />
                                                        </div>
                                                        <div className="case-card-caption">
                                                            <span className="case-card-step">{slide.step}</span>
                                                            <span className="case-card-label">{slide.label}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="case-cards-controls">
                                            <button
                                                type="button"
                                                className="case-cards-nav case-cards-prev"
                                                id="caseCardsPrev"
                                                ref={prevBtnRef}
                                                aria-label="Previous preview card"
                                            >
                                                <i className="fa-solid fa-arrow-left" aria-hidden="true" />
                                            </button>
                                            <div
                                                className="case-cards-pagination"
                                                id="caseCardsPagination"
                                                ref={paginationRef}
                                            />
                                            <button
                                                type="button"
                                                className="case-cards-nav case-cards-next"
                                                id="caseCardsNext"
                                                ref={nextBtnRef}
                                                aria-label="Next preview card"
                                            >
                                                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <p className="section-lead mb-0" id="caseModalSummary">
                                        {project?.summary || ''}
                                    </p>
                                    <div className="case-metrics-row" id="caseModalMetrics">
                                        {(project?.metrics || []).map((m) => (
                                            <div className="case-metric-box" key={m.label}>
                                                <strong>{m.val}</strong>
                                                <span>{m.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <>
                                <img
                                    src={resolveAsset(project?.image || 'img/ezy-billing.png')}
                                    alt={project?.title || ''}
                                    className="case-modal-image"
                                    id="caseModalImage"
                                />
                                <p className="section-lead" id="caseModalSummary">
                                    {project?.summary || ''}
                                </p>
                                <div className="case-metrics-row" id="caseModalMetrics">
                                    {(project?.metrics || []).map((m) => (
                                        <div className="case-metric-box" key={m.label}>
                                            <strong>{m.val}</strong>
                                            <span>{m.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        <div className="row g-4 mt-1">
                            <div className="col-md-6">
                                <h6 className="text-uppercase small fw-semibold text-muted mb-2">
                                    The Challenge
                                </h6>
                                <p className="small text-secondary mb-0" id="caseModalChallenge">
                                    {project?.challenge || ''}
                                </p>
                            </div>
                            <div className="col-md-6">
                                <h6 className="text-uppercase small fw-semibold text-muted mb-2">
                                    Design Approach
                                </h6>
                                <p className="small text-secondary mb-0" id="caseModalSolution">
                                    {project?.solution || ''}
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 pt-3 border-top d-flex align-items-center justify-content-between flex-wrap gap-3">
                            <div className="case-tools-inline" id="caseModalTools">
                                {(project?.tools || []).map((tool) => (
                                    <span key={tool}>{tool}</span>
                                ))}
                            </div>

                            <div className="case-modal-actions">
                                <GooeyButton
                                    label="Visit Live Site"
                                    variant="lime"
                                    href={liveUrl || '#'}
                                    id="caseModalLiveBtn"
                                    wrapperId="caseModalLiveWrap"
                                    hidden={!liveUrl}
                                    external={Boolean(liveUrl)}
                                    cursorOpaque={false}
                                    ariaLabel={project ? `Visit ${project.title} live site` : undefined}
                                />

                                <GooeyButton
                                    label="Discuss Project"
                                    variant="dark"
                                    href={mode === 'swiper' ? '/#contact' : '#contact'}
                                    id="caseModalCta"
                                    cursorOpaque={false}
                                    onClick={handleDiscussClick}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

