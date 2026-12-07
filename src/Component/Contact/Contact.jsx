import emailjs from '@emailjs/browser';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import MotionCard from '../MotionCard';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null);
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.contact-reveal', {
                y: 28,
                opacity: 0,
                duration: 0.7,
                stagger: 0.12,
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 78%',
                    once: true,
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.email || !form.message) return;

        try {
            setLoading(true);
            setStatus(null);
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    name: form.name,
                    email: form.email,
                    phone: form.phone,
                    message: form.message,
                },
                {
                    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
                }
            );
            setStatus({ type: 'success', text: 'Message sent successfully. I will reply soon!' });
            setForm({ name: '', email: '', phone: '', message: '' });
        } catch (err) {
            console.error(err);
            setStatus({ type: 'error', text: 'Something went wrong. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section ref={sectionRef} id="contact" className="border-t border-[var(--border-hairline)] py-20 md:py-28">
            <div className="mx-auto max-w-6xl px-6">
                <div className="contact-reveal mb-14">
                    <p className="font-mono-tech mb-2 text-xs font-semibold tracking-widest text-[var(--accent-primary)] uppercase">
                        07 // Contact
                    </p>
                    <h2 className="mb-3 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl md:text-5xl">
                        Get In Touch
                    </h2>
                    <p className="max-w-xl text-base text-[var(--text-muted)]">
                        Have a project in mind or want to collaborate? Drop a message below or reach out directly.
                    </p>
                </div>

                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="contact-reveal lg:col-span-5">
                        <MotionCard className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-md sm:p-8">
                            <div className="relative z-10 flex h-full flex-col justify-between">
                                <div>
                                    <h3 className="mb-6 text-xl font-bold text-[var(--text-primary)]">
                                        Direct Channels
                                    </h3>

                                    <div className="space-y-4">
                                        <a
                                            href="mailto:syedsifat2004@gmail.com"
                                            className="flex items-center gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
                                        >
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-primary)]">
                                                <Mail size={18} />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-mono-tech text-xs text-[var(--text-muted)] uppercase">
                                                    Email
                                                </p>
                                                <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                                                    syedsifat2004@gmail.com
                                                </p>
                                            </div>
                                        </a>

                                        <a
                                            href="tel:+8801865288579"
                                            className="flex items-center gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
                                        >
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-primary)]">
                                                <Phone size={18} />
                                            </div>
                                            <div>
                                                <p className="font-mono-tech text-xs text-[var(--text-muted)] uppercase">
                                                    Phone
                                                </p>
                                                <p className="tabular-nums text-sm font-semibold text-[var(--text-primary)]">
                                                    +880 1865-288579
                                                </p>
                                            </div>
                                        </a>

                                        <a
                                            href="https://wa.me/8801865288579"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
                                        >
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-secondary)]">
                                                <MessageCircle size={18} />
                                            </div>
                                            <div>
                                                <p className="font-mono-tech text-xs text-[var(--text-muted)] uppercase">
                                                    WhatsApp
                                                </p>
                                                <p className="tabular-nums text-sm font-semibold text-[var(--text-primary)]">
                                                    +880 1865-288579
                                                </p>
                                            </div>
                                        </a>
                                    </div>
                                </div>

                                <div className="mt-8 flex items-center gap-2.5 border-t border-[var(--border-hairline)] pt-5">
                                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]" />
                                    <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                                        Typical response time: within 24 hours
                                    </p>
                                </div>
                            </div>
                        </MotionCard>
                    </div>

                    <div className="contact-reveal rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-md sm:p-8 lg:col-span-7">
                        <h3 className="mb-6 text-xl font-bold text-[var(--text-primary)]">
                            Send a Message
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="contact-name"
                                        className="mb-2 block text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase"
                                    >
                                        Your Name
                                    </label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        name="name"
                                        placeholder="e.g. Shakil Ahmed"
                                        required
                                        value={form.name}
                                        onChange={handleChange}
                                        className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)]/70 transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-email"
                                        className="mb-2 block text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase"
                                    >
                                        Your Email
                                    </label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        name="email"
                                        placeholder="you@example.com"
                                        required
                                        value={form.email}
                                        onChange={handleChange}
                                        className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)]/70 transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-phone"
                                    className="mb-2 block text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase"
                                >
                                    Contact Number
                                </label>
                                <input
                                    id="contact-phone"
                                    type="tel"
                                    name="phone"
                                    placeholder="+880 1XXX-XXXXXX"
                                    required
                                    value={form.phone}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)]/70 transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-message"
                                    className="mb-2 block text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase"
                                >
                                    Your Message
                                </label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows={4}
                                    placeholder="Write your message..."
                                    required
                                    value={form.message}
                                    onChange={handleChange}
                                    className="w-full resize-none rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)]/70 transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                                />
                            </div>

                            {status && (
                                <p
                                    role="status"
                                    className={`rounded-lg border px-4 py-2.5 text-sm font-medium ${
                                        status.type === 'success'
                                            ? 'border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 text-[var(--text-primary)]'
                                            : 'border-red-500/40 bg-red-500/10 text-red-500'
                                    }`}
                                >
                                    {status.text}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary-motion inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <Send size={16} />
                                {loading ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
