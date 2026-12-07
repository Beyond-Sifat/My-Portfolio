import { ArrowUp } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <div className="mx-auto max-w-6xl px-6 py-12">
                <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                    <div>
                        <div className="font-mono-tech mb-2 text-lg font-semibold tracking-tight">
                            <span className="text-[var(--accent-primary)]">&lt;</span>
                            <span className="text-[var(--text-primary)]">Beyond</span>
                            <span className="font-normal text-[var(--text-muted)]">Sifat</span>
                            <span className="text-[var(--accent-secondary)]">/&gt;</span>
                        </div>
                        <p className="text-sm text-[var(--text-muted)]">
                            Crafting interactive web experiences with React, Motion &amp; MERN.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        aria-label="Back to top"
                        className="btn-outline-motion inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold tracking-wider uppercase"
                    >
                        <span>Back to Top</span>
                        <ArrowUp size={14} />
                    </button>
                </div>

                <div className="font-mono-tech mt-8 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
                    <span>&copy; {currentYear} Beyond Sifat. All rights reserved.</span>
                    <span>Built with React · Tailwind CSS · GSAP · Motion</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
