import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Terminal } from 'lucide-react';
import React, { useEffect, useRef } from 'react';
import MotionCard from '../MotionCard';

gsap.registerPlugin(ScrollTrigger);

const AboutMe = () => {
    const sectionRef = useRef(null);

    const stats = [
        { value: '1', suffix: '+', label: 'Years Experience' },
        { value: '10', suffix: '+', label: 'Projects Completed' },
        { value: '10', suffix: '+', label: 'Technologies' },
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.about-reveal', {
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

    return (
        <section ref={sectionRef} id="about" className="border-t border-[var(--border-hairline)] py-20 md:py-28">
            <div className="mx-auto max-w-6xl px-6">
                <div className="about-reveal mb-14">
                    <p className="font-mono-tech mb-2 text-xs font-semibold tracking-widest text-[var(--accent-primary)] uppercase">
                        01 // About
                    </p>
                    <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl md:text-5xl">
                        About Me
                    </h2>
                </div>

                <div className="grid items-start gap-12 lg:grid-cols-12">
                    {/* Story + Interactive Stat Cards */}
                    <div className="about-reveal space-y-6 lg:col-span-7">
                        <p className="text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                            I started my coding journey in September 2024 by teaching myself the basics. In
                            January 2025, I joined a professional course to strengthen my engineering skills
                            and dive deeper into real-world projects.
                        </p>

                        <p className="text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                            I am currently a{' '}
                            <strong className="font-semibold text-[var(--text-primary)]">
                                frontend-focused MERN developer
                            </strong>{' '}
                            with experience in CRUD operations and working with REST APIs on the backend. My
                            favorite part of development is building creative, user-friendly interfaces that
                            not only work well but feel alive.
                        </p>

                        <div className="grid grid-cols-3 gap-4 pt-4">
                            {stats.map((stat) => (
                                <MotionCard
                                    key={stat.label}
                                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-sm"
                                >
                                    <div className="relative z-10">
                                        <div className="tabular-nums mb-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                                            {stat.value}
                                            <span className="text-[var(--accent-secondary)]">{stat.suffix}</span>
                                        </div>
                                        <div className="text-xs font-medium text-[var(--text-muted)] sm:text-sm">
                                            {stat.label}
                                        </div>
                                    </div>
                                </MotionCard>
                            ))}
                        </div>
                    </div>

                    {/* Interactive Profile Spec Card */}
                    <div className="about-reveal lg:col-span-5">
                        <MotionCard className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-lg">
                            <div className="relative z-10">
                                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3">
                                    <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                                        <Terminal size={14} className="text-[var(--accent-primary)]" />
                                        <span className="font-mono-tech">sifat.profile.json</span>
                                    </div>
                                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]" />
                                </div>

                                <div className="font-mono-tech space-y-3 p-6 text-xs leading-relaxed sm:text-sm">
                                    <div className="flex justify-between gap-4 border-b border-[var(--border-hairline)] pb-2.5">
                                        <span className="text-[var(--text-muted)]">role</span>
                                        <span className="text-right font-medium text-[var(--text-primary)]">
                                            MERN Stack Developer
                                        </span>
                                    </div>
                                    <div className="flex justify-between gap-4 border-b border-[var(--border-hairline)] pb-2.5">
                                        <span className="text-[var(--text-muted)]">primary_focus</span>
                                        <span className="text-right font-medium text-[var(--text-primary)]">
                                            React / Interactive UI
                                        </span>
                                    </div>
                                    <div className="flex justify-between gap-4 border-b border-[var(--border-hairline)] pb-2.5">
                                        <span className="text-[var(--text-muted)]">backend</span>
                                        <span className="text-right font-medium text-[var(--text-primary)]">
                                            Node, Express, MongoDB
                                        </span>
                                    </div>
                                    <div className="flex justify-between gap-4 border-b border-[var(--border-hairline)] pb-2.5">
                                        <span className="text-[var(--text-muted)]">degree</span>
                                        <span className="text-right font-medium text-[var(--text-primary)]">
                                            BSc in CSE (2025–Now)
                                        </span>
                                    </div>
                                    <div className="flex justify-between gap-4">
                                        <span className="text-[var(--text-muted)]">mindset</span>
                                        <span className="text-right font-semibold text-[var(--accent-secondary)]">
                                            Curious &amp; Explorer
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </MotionCard>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
