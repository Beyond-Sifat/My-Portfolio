import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, BookOpen, Clock } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import MotionCard from '../MotionCard';

gsap.registerPlugin(ScrollTrigger);

const Blog = () => {
    const [posts, setPosts] = useState([]);
    const sectionRef = useRef(null);

    useEffect(() => {
        fetch('/blog.json')
            .then((res) => res.json())
            .then((data) => setPosts(data))
            .catch((err) => console.error('Error loading blog posts:', err));
    }, []);

    const previewPosts = posts.slice(0, 3);

    useEffect(() => {
        if (previewPosts.length === 0) return;

        const ctx = gsap.context(() => {
            gsap.from('.blog-preview-reveal', {
                y: 26,
                opacity: 0,
                duration: 0.7,
                stagger: 0.12,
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
    }, [previewPosts.length]);

    return (
        <section ref={sectionRef} id="blog" className="border-t border-[var(--border-hairline)] py-20 md:py-28">
            <div className="mx-auto max-w-6xl px-6">
                <div className="blog-preview-reveal mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <p className="font-mono-tech mb-2 text-xs font-semibold tracking-widest text-[var(--accent-primary)] uppercase">
                            06 // Tech Notes
                        </p>
                        <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl md:text-5xl">
                            Tech &amp; Dev Blog
                        </h2>
                    </div>

                    <Link
                        to="/blog"
                        className="btn-primary-motion inline-flex min-h-[44px] w-fit items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold"
                    >
                        <span>Show More Articles</span>
                        <ArrowRight size={16} />
                    </Link>
                </div>

                {/* Home Preview: 3 Latest Articles */}
                <div className="grid gap-6 md:grid-cols-3">
                    {previewPosts.map((post) => (
                        <div key={post.id} className="blog-preview-reveal">
                            <Link to={`/blog/${post.id}`} data-cursor-text="READ" className="block h-full">
                                <MotionCard className="group flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-sm">
                                    <div className="relative z-10">
                                        <div className="mb-4 flex items-center justify-between gap-2">
                                            <span className="font-mono-tech rounded-md border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 px-2.5 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                                                {post.category}
                                            </span>
                                            <span className="font-mono-tech inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                                                <Clock size={12} className="text-[var(--accent-secondary)]" />
                                                {post.readTime}
                                            </span>
                                        </div>

                                        <h3 className="mb-3 text-lg font-bold text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent-primary)] sm:text-xl">
                                            {post.title}
                                        </h3>

                                        <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-[var(--text-muted)]">
                                            {post.summary}
                                        </p>
                                    </div>

                                    <div className="relative z-10 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
                                        <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                                            {post.date}
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] transition-transform duration-200 group-hover:translate-x-1">
                                            Read <ArrowUpRight size={14} />
                                        </span>
                                    </div>
                                </MotionCard>
                            </Link>
                        </div>
                    ))}
                </div>

                {posts.length === 0 && (
                    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-14 text-center">
                        <BookOpen className="mx-auto mb-3 h-7 w-7 animate-pulse text-[var(--accent-primary)]" />
                        <p className="text-sm font-medium text-[var(--text-muted)]">Loading articles...</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Blog;
