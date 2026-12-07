import { useState, useEffect, useRef } from 'react';
import { CONTACT_SERVICE_OPTIONS, CONTACT_SOCIAL_LINKS } from '../../data/portfolioContent';
import { GooeyButton } from '../common/Button';
import Footer from '../Footer/Footer';
import './ContactSection.css';

const EMAIL_ADDRESS = 'bhuniasouvik01@gmail.com';

export default function ContactSection({ selectedServicePreset }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [service, setService] = useState('UI/UX Design');
    const [message, setMessage] = useState('');
    const [isCopied, setIsCopied] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [feedback, setFeedback] = useState(null);
    const copyTimerRef = useRef(null);

    useEffect(() => {
        if (selectedServicePreset?.value) {
            setService(selectedServicePreset.value);
        }
    }, [selectedServicePreset]);

    useEffect(() => {
        return () => {
            if (copyTimerRef.current) {
                clearTimeout(copyTimerRef.current);
            }
        };
    }, []);

    const markCopied = () => {
        setIsCopied(true);
        if (copyTimerRef.current) {
            clearTimeout(copyTimerRef.current);
        }
        copyTimerRef.current = setTimeout(() => {
            setIsCopied(false);
        }, 2000);
    };

    const fallbackCopyEmail = () => {
        const textarea = document.createElement('textarea');
        textarea.value = EMAIL_ADDRESS;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            if (document.execCommand('copy')) {
                markCopied();
            }
        } finally {
            document.body.removeChild(textarea);
        }
    };

    const handleCopyEmail = () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(EMAIL_ADDRESS).then(markCopied).catch(fallbackCopyEmail);
        } else {
            fallbackCopyEmail();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSubmitting) {
            return;
        }

        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedMessage = message.trim();
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

        if (!trimmedName || !emailValid || trimmedMessage.length < 10) {
            setFeedback({
                type: 'error',
                text: 'Please provide your name, a valid email address, and a brief note (at least 10 characters).',
            });
            return;
        }

        setIsSubmitting(true);
        setFeedback(null);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: trimmedName,
                    email: trimmedEmail,
                    service,
                    message: trimmedMessage,
                }),
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok || !data.ok) {
                throw new Error(data.error || 'Failed to send your inquiry. Please try again.');
            }

            setFeedback({
                type: 'success',
                name: trimmedName,
            });

            setName('');
            setEmail('');
            setService('UI/UX Design');
            setMessage('');
        } catch (err) {
            setFeedback({
                type: 'error',
                text: err?.message || 'Unable to send your inquiry right now. Please try emailing directly.',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="next-page-dark" id="contact">
            <div className="container">
                <div className="next-page-top reveal-up">
                    <div>
                        <span className="section-eyebrow is-dark">
                            <span className="eyebrow-num">06</span>Get In Touch
                        </span>
                        <h2 className="next-page-title" data-cursor="-opaque">
                            TIME TO <br /> CREATE!
                        </h2>
                    </div>

                    <GooeyButton
                        label="Email Me"
                        variant="light"
                        href={`mailto:${EMAIL_ADDRESS}`}
                    />
                </div>

                <div className="contact-grid-row reveal-up">
                    <div className="contact-info-list">
                        <div className="contact-info-item">
                            <h6>Email Address</h6>
                            <div>
                                <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>
                                <button
                                    type="button"
                                    className={`copy-email-inline${isCopied ? ' is-copied' : ''}`}
                                    id="copyEmailBtn"
                                    data-email={EMAIL_ADDRESS}
                                    onClick={handleCopyEmail}
                                >
                                    {isCopied ? 'Copied' : 'Copy'}
                                </button>
                            </div>
                        </div>

                        <div className="contact-info-item">
                            <h6>Call Info</h6>
                            <a href="tel:+918918186358">+91 8918186358</a>
                        </div>

                        <div className="contact-info-item">
                            <h6>Location</h6>
                            <span className="info-text">Kolkata, West Bengal, India</span>
                        </div>

                        <div className="contact-social-links" aria-label="Social Media">
                            {CONTACT_SOCIAL_LINKS.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <form
                            id="portfolioContactForm"
                            className="editorial-contact-form"
                            noValidate
                            onSubmit={handleSubmit}
                        >
                            <div className="row g-4">
                                <div className="col-md-6 editorial-field">
                                    <label htmlFor="contactName">Your Name</label>
                                    <input
                                        type="text"
                                        id="contactName"
                                        name="name"
                                        className="editorial-line-input"
                                        placeholder="Aarav Roy"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                                <div className="col-md-6 editorial-field">
                                    <label htmlFor="contactEmail">Email Address</label>
                                    <input
                                        type="email"
                                        id="contactEmail"
                                        name="email"
                                        className="editorial-line-input"
                                        placeholder="you@company.com"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                                <div className="col-12 editorial-field">
                                    <label htmlFor="contactService">Project Type</label>
                                    <select
                                        id="contactService"
                                        name="service"
                                        className="editorial-line-input"
                                        value={service}
                                        onChange={(e) => setService(e.target.value)}
                                    >
                                        {CONTACT_SERVICE_OPTIONS.map((opt) => (
                                            <option key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="col-12 editorial-field">
                                    <label htmlFor="contactMessage">Project Brief</label>
                                    <textarea
                                        id="contactMessage"
                                        name="message"
                                        rows="3"
                                        className="editorial-line-input"
                                        placeholder="Tell me about your product, timeline, or goals..."
                                        required
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="pt-2">
                                <GooeyButton
                                    label={isSubmitting ? 'Sending...' : 'Send Inquiry'}
                                    variant="light"
                                    type="submit"
                                    disabled={isSubmitting}
                                />
                            </div>

                            <div
                                id="contactFormFeedback"
                                className={`form-feedback${
                                    feedback ? (feedback.type === 'success' ? ' is-success' : ' is-error') : ''
                                }`}
                                role="status"
                                aria-live="polite"
                            >
                                {feedback?.type === 'error' && feedback.text}
                                {feedback?.type === 'success' && (
                                    <>
                                        Thanks, <strong>{feedback.name}</strong> — your inquiry has been sent.
                                    </>
                                )}
                            </div>
                        </form>
                    </div>
                </div>

                {/* MexDot Personal Light Footer Pill inside Dark Band */}
                <Footer variant="home" />
            </div>
        </section>
    );
}

