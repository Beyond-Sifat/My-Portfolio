import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Building, Calendar, ExternalLink, FileBadge, School, Trophy } from 'lucide-react';
import { AnimatePresence, motion as Motion } from 'motion/react';
import React, { useEffect, useRef, useState } from 'react';
import MotionCard from '../MotionCard';

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
    const [activeData, setActiveData] = useState('academic');
    const sectionRef = useRef(null);

    const academicData = [
        {
            date: '2025 - Present',
            name: 'BSc in Computer Science and Engineering',
            institution: 'East Delta University',
            description:
                'Pursuing a Bachelor of Science in Computer Science and Engineering with a focus on software development, algorithms, and data structures.',
            metaLabel: 'GPA',
            metaValue: '3.33',
            status: 'Running',
        },
        {
            date: '2023 - 2024',
            name: 'HSC',
            institution: 'Kazem Ali College, Chawkbazar',
            description:
                'Completed Higher Secondary Certificate with focus on science subjects. Strong foundation in physics.',
            metaLabel: 'GPA',
            metaValue: '4.83',
            status: 'Completed',
        },
        {
            date: '2020 - 2022',
            name: 'SSC',
            institution: 'Burischar High School, Hathazari',
            description: 'Completed Secondary School Certificate with focus on science subjects.',
            metaLabel: 'GPA',
            metaValue: '4.83',
            status: 'Completed',
        },
    ];

    const certificationData = [
        {
            date: '2025',
            name: 'Complete Web Development (MERN)',
            institution: 'Programming Hero',
            description:
                'Comprehensive web development course covering MERN stack, modern JavaScript, and industry best practices.',
            metaLabel: 'ID',
            metaValue: 'WEB11-0810',
            status: 'Completed',
            certificateUrl: '#', // Replace '#' with your certificate link
        },
        {
            date: '2026',
            name: 'Cross-Platform Mobile Apps with Flutter',
            institution: 'Self-Paced & Applied Training',
            description:
                'Completed core Flutter widget architecture, state management, and REST API integration for mobile projects.',
            metaLabel: 'Focus',
            metaValue: 'Flutter & Dart',
            status: 'Completed',
            certificateUrl: '#', // Replace '#' with your certificate link
        },
        {
            date: '2026 - Present',
            name: '[Update Course Name]',
            institution: '[Update Platform / Institute]',
            description:
                'Currently enrolled—update this card with your active course details, topics, and progress.',
            metaLabel: 'Track',
            metaValue: 'In Progress',
            status: 'Running',
        },
    ];

    const achievementsData = [
        {
            date: '2026',
            name: '[University Hackathon Name]',
            institution: 'East Delta University',
            description:
                'Built and pitched a working software prototype under timed hackathon constraints, collaborating on frontend UI and rapid problem-solving. [Update project & team details]',
            metaLabel: 'Achievement',
            metaValue: 'Certified Participant / Finalist',
            status: 'Certified',
            certificateUrl: '#', // Replace '#' with your Google Drive / PDF certificate link
        },
    ];

    const data =
        activeData === 'academic'
            ? academicData
            : activeData === 'certifications'
                ? certificationData
                : achievementsData;

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.edu-header', {
                y: 26,
                opacity: 0,
                duration: 0.7,
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                    once: true,
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="education" className="border-t border-[var(--border-hairline)] py-20 md:py-28">
            <div className="mx-auto max-w-6xl px-6">
                <div className="edu-header mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div>
                        <p className="font-mono-tech mb-2 text-xs font-semibold tracking-widest text-[var(--accent-primary)] uppercase">
                            04 // Background &amp; Achievements
                        </p>
                        <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl md:text-5xl">
                            Education &amp; Achievements
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                        <button
                            type="button"
                            onClick={() => setActiveData('academic')}
                            className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold ${activeData === 'academic' ? 'btn-primary-motion' : 'btn-outline-motion'
                                }`}
                        >
                            <School size={16} />
                            Academic
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveData('certifications')}
                            className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold ${activeData === 'certifications' ? 'btn-primary-motion' : 'btn-outline-motion'
                                }`}
                        >
                            <FileBadge size={16} />
                            Certifications
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveData('achievements')}
                            className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold ${activeData === 'achievements' ? 'btn-primary-motion' : 'btn-outline-motion'
                                }`}
                        >
                            <Trophy size={16} />
                            Achievements
                        </button>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    <Motion.div
                        key={activeData}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="grid gap-6 md:grid-cols-3"
                    >
                        {data.map((item) => {
                            const isRunning = item.status === 'Running';
                            return (
                                <MotionCard
                                    key={item.name}
                                    className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-sm"
                                >
                                    <div className="relative z-10 flex h-full flex-col justify-between">
                                        <div>
                                            <div className="mb-4 flex items-center justify-between gap-2">
                                                <div className="font-mono-tech tabular-nums flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                                                    <Calendar size={14} className="text-[var(--accent-primary)]" />
                                                    <span>{item.date}</span>
                                                </div>
                                                <span
                                                    className={`font-mono-tech inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${isRunning
                                                            ? 'border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]'
                                                            : 'border border-[var(--accent-secondary)]/40 bg-[var(--accent-secondary)]/10 text-[var(--accent-secondary)]'
                                                        }`}
                                                >
                                                    {item.status === 'Certified' && <Award size={11} />}
                                                    {item.status}
                                                </span>
                                            </div>

                                            <h3 className="mb-2.5 text-xl font-bold text-[var(--text-primary)]">
                                                {item.name}
                                            </h3>

                                            <div className="mb-4 flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
                                                <Building size={15} className="shrink-0 text-[var(--accent-secondary)]" />
                                                <span>{item.institution}</span>
                                            </div>

                                            <p className="mb-6 text-sm leading-relaxed text-[var(--text-muted)]">
                                                {item.description}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4">
                                            <span className="font-mono-tech tabular-nums inline-flex items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]">
                                                <span className="h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
                                                {item.metaLabel}: {item.metaValue}
                                            </span>

                                            {item.certificateUrl && (
                                                <a
                                                    href={item.certificateUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn-outline-motion inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold"
                                                >
                                                    <span>Certificate</span>
                                                    <ExternalLink size={12} />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </MotionCard>
                            );
                        })}
                    </Motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Education;
