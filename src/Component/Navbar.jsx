import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion as Motion } from 'motion/react';
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import useDarkTheme from '../hooks/useDarkTheme';

const navLinks = ['Home', 'About', 'Experience', 'Skills', 'Education', 'Projects', 'Blog', 'Contact'];

const Navbar = () => {
    const { theme, themeToggle } = useDarkTheme();
    const [openMenu, setOpenMenu] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const handleScroll = (id) => {
        const targetId = id.toLowerCase();
        setOpenMenu(false);

        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
            }, 120);
            return;
        }

        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-[var(--border-hairline)] bg-[var(--bg-base)]/80 backdrop-blur-lg">
            <nav
                aria-label="Primary Navigation"
                className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
            >
                <Link
                    to="/"
                    onClick={() => handleScroll('home')}
                    className="font-mono-tech flex items-center gap-0.5 text-base font-semibold tracking-tight select-none"
                >
                    <span className="text-[var(--accent-primary)]">&lt;</span>
                    <span className="text-[var(--text-primary)]">Beyond</span>
                    <span className="font-normal text-[var(--text-muted)]">Sifat</span>
                    <span className="text-[var(--accent-secondary)]">/&gt;</span>
                </Link>

                <div className="hidden items-center gap-7 md:flex">
                    <ul className="flex items-center gap-7">
                        {navLinks.map((link) => (
                            <li key={link}>
                                <button
                                    type="button"
                                    onClick={() => handleScroll(link)}
                                    className="group relative py-1 text-sm font-medium text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text-primary)]"
                                >
                                    {link}
                                    <span
                                        aria-hidden="true"
                                        className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] transition-all duration-250 group-hover:w-full"
                                    />
                                </button>
                            </li>
                        ))}
                    </ul>

                    <button
                        type="button"
                        onClick={themeToggle}
                        aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                        className="btn-outline-motion flex h-10 w-10 items-center justify-center rounded-lg"
                    >
                        {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
                    </button>
                </div>

                <div className="flex items-center gap-3 md:hidden">
                    <button
                        type="button"
                        onClick={themeToggle}
                        aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                        className="btn-outline-motion flex h-11 w-11 items-center justify-center rounded-lg"
                    >
                        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                    </button>
                    <button
                        type="button"
                        onClick={() => setOpenMenu((prev) => !prev)}
                        aria-label={openMenu ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={openMenu}
                        className="btn-outline-motion flex h-11 w-11 items-center justify-center rounded-lg"
                    >
                        {openMenu ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {openMenu && (
                    <Motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-base)] md:hidden"
                    >
                        <ul className="flex flex-col px-6 py-4">
                            {navLinks.map((link) => (
                                <li key={link}>
                                    <button
                                        type="button"
                                        onClick={() => handleScroll(link)}
                                        className="flex w-full items-center justify-between py-3 text-left text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)]"
                                    >
                                        <span>{link}</span>
                                        <span className="font-mono-tech text-xs text-[var(--accent-secondary)]">→</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </Motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
