import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Code, ExternalLink, Github } from 'lucide-react';
import { AnimatePresence, motion as Motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import MotionCard from '../MotionCard';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [activeFilter, setActiveFilter] = useState('All');
    const sectionRef = useRef(null);

    useEffect(() => {
        fetch('/project.json')
            .then((res) => res.json())
            .then((data) => setProjects(data))
            .catch((err) => console.error('Error loading projects:', err));
    }, []);

    const categories = ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))];
    const filteredProjects =
        activeFilter === 'All'
            ? projects
            : projects.filter((p) => p.category === activeFilter);

    useEffect(() => {
        if (projects.length === 0) return;

        const ctx = gsap.context(() => {
            gsap.from('.projects-header', {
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
    }, [projects]);

    return (
        <section ref={sectionRef} id="projects" className="border-t border-[var(--border-hairline)] py-20 md:py-28">
            <div className="mx-auto max-w-6xl px-6">
                {/* Header & Filters */}
                <div className="projects-header mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div>
                        <p className="font-mono-tech mb-2 text-xs font-semibold tracking-widest text-[var(--accent-primary)] uppercase">
                            05 // Selected Work
                        </p>
                        <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl md:text-5xl">
                            My Works
                        </h2>
                    </div>

                    {projects.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setActiveFilter(cat)}
                                    className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                                        activeFilter === cat ? 'btn-primary-motion' : 'btn-outline-motion'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Filtered Grid */}
                <Motion.div layout className="grid gap-8 lg:grid-cols-2">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <Motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <MotionCard className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-md">
                                    {/* Image Preview */}
                                    <Link
                                        to={`/projectsDetails/${project.id}`}
                                        data-cursor-text="VIEW"
                                        className="relative block aspect-[16/10] overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
                                    >
                                        <img
                                            src={project.image}
                                            alt={project.name}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                        <span className="font-mono-tech tabular-nums absolute top-4 left-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-3 py-1 text-xs font-bold text-[var(--accent-primary)] shadow-sm backdrop-blur-sm">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>

                                        {project.category && (
                                            <span className="font-mono-tech absolute top-4 right-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-secondary)] backdrop-blur-sm">
                                                {project.category}
                                            </span>
                                        )}
                                    </Link>

                                    {/* Card Body */}
                                    <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-7">
                                        <div>
                                            <h3 className="mb-3 text-2xl font-bold text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent-primary)]">
                                                {project.name}
                                            </h3>

                                            {project.description && (
                                                <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)]">
                                                    {project.description}
                                                </p>
                                            )}

                                            <div className="mb-6 flex flex-wrap gap-2">
                                                {project.technologies.slice(0, 4).map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                                {project.technologies.length > 4 && (
                                                    <span className="font-mono-tech rounded-md border border-[var(--border-hairline)] px-2.5 py-1 text-xs font-medium text-[var(--accent-secondary)]">
                                                        +{project.technologies.length - 4}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
                                            <Link
                                                to={`/projectsDetails/${project.id}`}
                                                data-cursor-text="VIEW"
                                                className="btn-primary-motion inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold"
                                            >
                                                <span>View Details</span>
                                                <ArrowUpRight size={15} />
                                            </Link>

                                            <a
                                                href={project.liveLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                data-cursor-text="LIVE"
                                                className="btn-outline-motion inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold"
                                                title="Live Demo"
                                            >
                                                <ExternalLink size={15} />
                                                <span>Live</span>
                                            </a>

                                            <a
                                                href={project.repoLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${project.name} source code on GitHub`}
                                                title="Source Code"
                                                className="btn-outline-motion inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold"
                                            >
                                                <Github size={15} />
                                                <span>Code</span>
                                            </a>
                                        </div>
                                    </div>
                                </MotionCard>
                            </Motion.div>
                        ))}
                    </AnimatePresence>
                </Motion.div>

                {projects.length === 0 && (
                    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-16 text-center">
                        <Code className="mx-auto mb-3 h-8 w-8 animate-pulse text-[var(--accent-primary)]" />
                        <p className="text-base font-medium text-[var(--text-primary)]">
                            Loading projects...
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Projects;
