import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LayoutGrid, Rows3 } from 'lucide-react';
import { AnimatePresence, motion as Motion } from 'motion/react';
import React, { useEffect, useRef, useState } from 'react';
import Marquee from 'react-fast-marquee';
import MotionCard from '../MotionCard';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = ['All', 'Frontend', 'Backend & DB', 'Mobile & Tools'];

const allSkills = [
    {
        name: 'React',
        category: 'Frontend',
        note: 'Component architecture, hooks, SPA & interactive UIs',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    },
    {
        name: 'Next.js',
        category: 'Frontend',
        note: 'Full-stack routing, SSR & API integration',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
    },
    {
        name: 'TypeScript',
        category: 'Frontend',
        note: 'Type-safe frontend & API contracts',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    },
    {
        name: 'JavaScript',
        category: 'Frontend',
        note: 'ES6+, async flows & DOM engineering',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    },
    {
        name: 'Tailwind CSS',
        category: 'Frontend',
        note: 'Responsive design systems & utility styling',
        logo: 'https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg',
    },
    {
        name: 'Redux',
        category: 'Frontend',
        note: 'Predictable global state management',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg',
    },
    {
        name: 'HTML5',
        category: 'Frontend',
        note: 'Semantic, accessible markup',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    },
    {
        name: 'CSS3',
        category: 'Frontend',
        note: 'Grid, Flexbox, custom properties & keyframes',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    },
    {
        name: 'Node.js',
        category: 'Backend & DB',
        note: 'REST APIs & server-side runtime',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    },
    {
        name: 'Express.js',
        category: 'Backend & DB',
        note: 'Middleware, routing & auth endpoints',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
    },
    {
        name: 'MongoDB',
        category: 'Backend & DB',
        note: 'NoSQL schemas, CRUD & aggregations',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    },
    {
        name: 'Firebase',
        category: 'Backend & DB',
        note: 'Auth, hosting & real-time services',
        logo: 'https://www.vectorlogo.zone/logos/firebase/firebase-icon.svg',
    },
    {
        name: 'MySQL',
        category: 'Backend & DB',
        note: 'Relational queries & structured data',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    },
    {
        name: 'REST API',
        category: 'Backend & DB',
        note: 'API design, integration & error handling',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
    },
    {
        name: 'Flutter',
        category: 'Mobile & Tools',
        note: 'Cross-platform mobile apps (Digispert)',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
    },
    {
        name: 'Jira',
        category: 'Mobile & Tools',
        note: 'Agile sprint planning & issue tracking',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg',
    },
    {
        name: 'ClickUp',
        category: 'Mobile & Tools',
        note: 'Task management & remote team collaboration',
        logo: 'https://cdn.simpleicons.org/clickup/7B68EE',
    },
    {
        name: 'Git',
        category: 'Mobile & Tools',
        note: 'Branching, rebasing & version control',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    },
    {
        name: 'GitHub',
        category: 'Mobile & Tools',
        note: 'Pull requests, code reviews & CI workflows',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    },
    {
        name: 'Figma',
        category: 'Mobile & Tools',
        note: 'Design handoff & UI prototyping',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
    },
    {
        name: 'Vercel',
        category: 'Mobile & Tools',
        note: 'Zero-config production deployments',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg',
    },
];

const Skills = () => {
    const sectionRef = useRef(null);
    const [activeCategory, setActiveCategory] = useState('All');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'marquee'
    const [selectedSkill, setSelectedSkill] = useState(allSkills[0]);

    const filteredSkills =
        activeCategory === 'All'
            ? allSkills
            : allSkills.filter((skill) => skill.category === activeCategory);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.skills-reveal', {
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

    const row1 = allSkills.slice(0, Math.ceil(allSkills.length / 2));
    const row2 = allSkills.slice(Math.ceil(allSkills.length / 2));

    const renderMarqueeTile = (skill) => (
        <Motion.div
            key={skill.name}
            whileHover={{ y: -4, scale: 1.04 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            className="mx-3 flex min-w-[160px] items-center gap-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-3.5 shadow-sm transition-colors duration-200 hover:border-[var(--accent-primary)]"
        >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-subtle)] p-1.5">
                <img src={skill.logo} alt={skill.name} loading="lazy" className="h-6 w-6 object-contain" />
            </div>
            <span className="text-sm font-semibold whitespace-nowrap text-[var(--text-primary)]">
                {skill.name}
            </span>
        </Motion.div>
    );

    return (
        <section ref={sectionRef} id="skills" className="border-t border-[var(--border-hairline)] py-20 md:py-28">
            <div className="mx-auto max-w-6xl px-6">
                {/* Header + Controls */}
                <div className="skills-reveal mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div>
                        <p className="font-mono-tech mb-2 text-xs font-semibold tracking-widest text-[var(--accent-primary)] uppercase">
                            03 // Stack &amp; Tools
                        </p>
                        <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl md:text-5xl">
                            My Skills
                        </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        {/* Category Filter */}
                        <div className="flex flex-wrap gap-2">
                            {skillCategories.map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => {
                                        setActiveCategory(cat);
                                        setViewMode('grid');
                                    }}
                                    className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                                        activeCategory === cat && viewMode === 'grid'
                                            ? 'btn-primary-motion'
                                            : 'btn-outline-motion'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* View Toggle */}
                        <div className="flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
                            <button
                                type="button"
                                aria-label="Interactive grid view"
                                onClick={() => setViewMode('grid')}
                                className={`rounded-md p-2 transition-colors ${
                                    viewMode === 'grid'
                                        ? 'bg-[var(--accent-primary)] text-white'
                                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                                }`}
                            >
                                <LayoutGrid size={16} />
                            </button>
                            <button
                                type="button"
                                aria-label="Marquee stream view"
                                onClick={() => setViewMode('marquee')}
                                className={`rounded-md p-2 transition-colors ${
                                    viewMode === 'marquee'
                                        ? 'bg-[var(--accent-primary)] text-white'
                                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                                }`}
                            >
                                <Rows3 size={16} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Selected Skill Spotlight Bar */}
                {viewMode === 'grid' && selectedSkill && (
                    <Motion.div
                        key={selectedSkill.name}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mb-8 flex flex-col justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 sm:flex-row sm:items-center"
                    >
                        <div className="flex items-center gap-3.5">
                            <img
                                src={selectedSkill.logo}
                                alt={selectedSkill.name}
                                className="h-7 w-7 object-contain"
                            />
                            <div>
                                <span className="font-bold text-[var(--text-primary)]">
                                    {selectedSkill.name}
                                </span>
                                <span className="mx-2 text-[var(--accent-secondary)]">//</span>
                                <span className="text-sm text-[var(--text-muted)]">
                                    {selectedSkill.note}
                                </span>
                            </div>
                        </div>
                        <span className="font-mono-tech w-fit rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--accent-primary)]">
                            {selectedSkill.category}
                        </span>
                    </Motion.div>
                )}

                {/* Interactive Grid vs Marquee */}
                {viewMode === 'grid' ? (
                    <Motion.div layout className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                        <AnimatePresence mode="popLayout">
                            {filteredSkills.map((skill) => {
                                const isSelected = selectedSkill?.name === skill.name;
                                return (
                                    <Motion.div
                                        key={skill.name}
                                        layout
                                        initial={{ opacity: 0, scale: 0.92 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.92 }}
                                        transition={{ duration: 0.22 }}
                                        onClick={() => setSelectedSkill(skill)}
                                        onMouseEnter={() => setSelectedSkill(skill)}
                                        className="cursor-pointer"
                                    >
                                        <MotionCard
                                            className={`flex flex-col items-center justify-center rounded-xl border p-5 text-center transition-colors ${
                                                isSelected
                                                    ? 'border-[var(--accent-primary)] bg-[var(--bg-surface)] shadow-md'
                                                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
                                            }`}
                                        >
                                            <div className="relative z-10 flex flex-col items-center">
                                                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--bg-subtle)] p-2.5">
                                                    <img
                                                        src={skill.logo}
                                                        alt={skill.name}
                                                        loading="lazy"
                                                        className="h-7 w-7 object-contain"
                                                    />
                                                </div>
                                                <p className="text-sm font-semibold text-[var(--text-primary)]">
                                                    {skill.name}
                                                </p>
                                                <p className="font-mono-tech mt-1 text-[10px] text-[var(--text-muted)] uppercase">
                                                    {skill.category}
                                                </p>
                                            </div>
                                        </MotionCard>
                                    </Motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </Motion.div>
                ) : (
                    <div className="space-y-4">
                        <Marquee gradient={false} speed={42} pauseOnHover>
                            {row1.map(renderMarqueeTile)}
                        </Marquee>
                        <Marquee gradient={false} speed={42} direction="right" pauseOnHover>
                            {row2.map(renderMarqueeTile)}
                        </Marquee>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Skills;
