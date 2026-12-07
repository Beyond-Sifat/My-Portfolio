import { ArrowLeft, Calendar, Code, ExternalLink, Github, Layers } from 'lucide-react';
import { motion as Motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import MotionCard from '../MotionCard';

const EASE = [0.22, 1, 0.36, 1];

const ProjectsDetails = () => {
    const { id } = useParams();
    const [project, setProject] = useState(null);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        fetch('/project.json')
            .then((res) => res.json())
            .then((data) => {
                const foundProject = data.find((p) => parseInt(p.id, 10) === parseInt(id, 10));
                setProject(foundProject);
            });
    }, [id]);

    if (!project) {
        return (
            <section className="flex min-h-[75vh] items-center justify-center px-6">
                <div className="text-center">
                    <Code className="mx-auto mb-4 h-8 w-8 animate-pulse text-[var(--accent-primary)]" />
                    <p className="font-mono-tech text-sm text-[var(--text-muted)]">
                        Loading project details...
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen py-16 md:py-24">
            <div className="mx-auto max-w-4xl px-6">
                <div className="mb-10">
                    <Link
                        to="/"
                        className="btn-outline-motion inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold"
                    >
                        <ArrowLeft size={15} />
                        Back to Portfolio
                    </Link>
                </div>

                <Motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="mb-10"
                >
                    <p className="font-mono-tech mb-2 text-xs font-semibold tracking-widest text-[var(--accent-primary)] uppercase">
                        Project // {String(project.id).padStart(2, '0')}
                    </p>
                    <h1 className="mb-4 text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
                        {project.name}
                    </h1>
                    {project.date && (
                        <div className="font-mono-tech inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
                            <Calendar size={14} className="text-[var(--accent-secondary)]" />
                            <span>Completed: {project.date}</span>
                        </div>
                    )}
                </Motion.div>

                <Motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
                    className="mb-10"
                >
                    <MotionCard className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xl">
                        <img
                            src={project.image}
                            alt={project.name}
                            className="relative z-10 w-full object-cover"
                        />
                    </MotionCard>
                </Motion.div>

                <Motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
                    className="space-y-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-md sm:p-8"
                >
                    <div>
                        <div className="mb-3 flex items-center gap-2.5">
                            <Layers size={18} className="text-[var(--accent-primary)]" />
                            <h2 className="text-xl font-bold text-[var(--text-primary)]">
                                Project Overview
                            </h2>
                        </div>
                        <p className="text-base leading-relaxed text-[var(--text-muted)]">
                            {project.description}
                        </p>
                    </div>

                    <div className="border-t border-[var(--border-hairline)] pt-6">
                        <div className="mb-4 flex items-center gap-2.5">
                            <Code size={18} className="text-[var(--accent-secondary)]" />
                            <h3 className="text-lg font-bold text-[var(--text-primary)]">
                                Technologies Used
                            </h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                                <span
                                    key={tech}
                                    className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-3.5 border-t border-[var(--border-hairline)] pt-6">
                        <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary-motion inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold"
                        >
                            <ExternalLink size={16} />
                            Live Site
                        </a>
                        <a
                            href={project.repoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline-motion inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold"
                        >
                            <Github size={16} />
                            Repository
                        </a>
                    </div>
                </Motion.div>
            </div>
        </section>
    );
};

export default ProjectsDetails;
