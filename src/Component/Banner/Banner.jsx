import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Download, Facebook, Github, Instagram, Linkedin, Twitter } from 'lucide-react';
import { motion as Motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import Tilt from 'react-parallax-tilt';
import myPic from '../../assets/sifat.png';

const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/Beyond-Sifat', icon: Github },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/beyond-sifat', icon: Linkedin },
    { name: 'X (Twitter)', href: 'https://x.com/beyond_sifat', icon: Twitter },
    { name: 'Facebook', href: 'https://www.facebook.com/beyond.sifat', icon: Facebook },
    { name: 'Instagram', href: 'https://www.instagram.com/beyond_sifat', icon: Instagram },
];

const Banner = () => {
    const [displayText, setDisplayText] = useState('');
    const role = 'Junior Frontend-Focused MERN Stack Developer';
    const heroRef = useRef(null);

    useEffect(() => {
        let index = 0;
        const timer = setInterval(() => {
            if (index <= role.length) {
                setDisplayText(role.slice(0, index));
                index++;
            } else {
                clearInterval(timer);
            }
        }, 50);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.hero-stagger', {
                y: 26,
                opacity: 0,
                duration: 0.75,
                stagger: 0.09,
                ease: 'power3.out',
                clearProps: 'transform',
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    const scrollToSection = (sectionId) => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section ref={heroRef} className="relative flex min-h-[calc(100vh-73px)] items-center py-16 md:py-24">
            <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 md:grid-cols-12">
                {/* Text Column */}
                <div className="text-center md:col-span-7 md:text-left">
                    <div className="hero-stagger mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-1.5 shadow-sm">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-primary)] opacity-75" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]" />
                        </span>
                        <span className="font-mono-tech text-xs font-medium tracking-wider text-[var(--text-muted)] uppercase">
                            Available for Work
                        </span>
                    </div>

                    <h1 className="hero-stagger mb-4 text-5xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
                        Hi, I&apos;m{' '}
                        <span className="text-accent-gradient">Sifat</span>
                        <span className="text-[var(--accent-secondary)]">.</span>
                    </h1>

                    <h2 className="hero-stagger font-mono-tech mb-6 min-h-[2rem] text-base font-medium text-[var(--text-muted)] sm:text-lg">
                        <span>{displayText}</span>
                        <span
                            aria-hidden="true"
                            className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-[var(--accent-primary)] align-middle"
                        />
                    </h2>

                    <p className="hero-stagger mx-auto mb-10 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg md:mx-0">
                        Crafting interactive, scalable web applications using{' '}
                        <span className="font-semibold text-[var(--text-primary)]">MongoDB</span>,{' '}
                        <span className="font-semibold text-[var(--text-primary)]">Express.js</span>,{' '}
                        <span className="font-semibold text-[var(--text-primary)]">React</span>,{' '}
                        <span className="font-semibold text-[var(--text-primary)]">Node.js</span>, and{' '}
                        <span className="font-semibold text-[var(--text-primary)]">Tailwind CSS</span>—with
                        a strong focus on fluid motion and user experience.
                    </p>

                    {/* Action Buttons */}
                    <div className="hero-stagger flex flex-wrap items-center justify-center gap-3.5 md:justify-start">
                        <button
                            type="button"
                            onClick={() => scrollToSection('projects')}
                            className="btn-primary-motion inline-flex min-h-[46px] items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold"
                        >
                            View My Work
                            <ArrowUpRight size={17} />
                        </button>

                        <button
                            type="button"
                            onClick={() => scrollToSection('contact')}
                            className="btn-outline-motion inline-flex min-h-[46px] items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold"
                        >
                            Get In Touch
                        </button>

                        <a
                            href="https://drive.google.com/file/d/1vrwY6JXCO2pzZqrFe7aLGxx3Y-7sSwEb/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline-motion inline-flex min-h-[46px] items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
                        >
                            <Download size={16} />
                            My Resume
                        </a>
                    </div>

                    {/* Social Links */}
                    <div className="hero-stagger mt-10 flex items-center justify-center gap-2.5 md:justify-start">
                        {socialLinks.map((item) => {
                            const SocialIcon = item.icon;
                            return (
                                <Motion.a
                                    key={item.name}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={item.name}
                                    title={item.name}
                                    whileHover={{ y: -3, scale: 1.06 }}
                                    whileTap={{ scale: 0.94 }}
                                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] transition-colors duration-200 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                                >
                                    <SocialIcon size={18} />
                                </Motion.a>
                            );
                        })}
                    </div>
                </div>

                {/* 3D Tilt Portrait Column */}
                <div className="hero-stagger flex justify-center md:col-span-5 md:justify-end">
                    <Tilt
                        tiltMaxAngleX={8}
                        tiltMaxAngleY={8}
                        perspective={1000}
                        scale={1.02}
                        transitionSpeed={500}
                        glareEnable
                        glareMaxOpacity={0.14}
                        glareColor="#10b981"
                        className="w-64 sm:w-80 lg:w-96"
                    >
                        <div data-cursor="card" className="group relative">
                            <div
                                aria-hidden="true"
                                className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[var(--accent-primary)]/40 via-transparent to-[var(--accent-secondary)]/40 opacity-60 blur-md transition-opacity duration-300 group-hover:opacity-100"
                            />
                            <div className="relative overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl">
                                <img
                                    src={myPic}
                                    alt="Sifat — Frontend-Focused MERN Stack Developer"
                                    className="aspect-[4/4.3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3">
                                    <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                                        BEYOND_SIFAT
                                    </span>
                                    <span className="font-mono-tech text-xs font-semibold text-[var(--accent-primary)]">
                                        MERN // FRONTEND
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Tilt>
                </div>
            </div>

            {/* Scroll Indicator */}
            <Motion.button
                type="button"
                aria-label="Scroll to About section"
                onClick={() => scrollToSection('about')}
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="btn-outline-motion absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center justify-center rounded-full p-2.5 md:flex"
            >
                <ArrowDown size={16} />
            </Motion.button>
        </section>
    );
};

export default Banner;
