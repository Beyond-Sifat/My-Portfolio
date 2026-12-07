import { ArrowLeft, ArrowUpRight, BookOpen, Clock, Search } from 'lucide-react';
import { AnimatePresence, motion as Motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import MotionCard from '../MotionCard';

const BlogPage = () => {
    const [posts, setPosts] = useState([]);
    const [activeCategory, setActiveCategory] = useState('All');
    const [query, setQuery] = useState('');

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        fetch('/blog.json')
            .then((res) => res.json())
            .then((data) => setPosts(data))
            .catch((err) => console.error('Error loading blog posts:', err));
    }, []);

    const categories = ['All', ...new Set(posts.map((p) => p.category).filter(Boolean))];
    const filteredPosts = posts.filter((post) => {
        const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
        const matchesQuery =
            !query.trim() ||
            post.title.toLowerCase().includes(query.toLowerCase()) ||
            post.summary.toLowerCase().includes(query.toLowerCase()) ||
            post.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
        return matchesCategory && matchesQuery;
    });

    return (
        <section className="min-h-screen py-16 md:py-24">
            <div className="mx-auto max-w-6xl px-6">
                <div className="mb-10">
                    <Link
                        to="/"
                        className="btn-outline-motion inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold"
                    >
                        <ArrowLeft size={15} />
                        Back to Home
                    </Link>
                </div>

                <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div>
                        <p className="font-mono-tech mb-2 text-xs font-semibold tracking-widest text-[var(--accent-primary)] uppercase">
                            All Articles // {posts.length} Posts
                        </p>
                        <h1 className="text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
                            Tech &amp; Dev Blog
                        </h1>
                    </div>

                    {/* Search Input */}
                    <div className="relative w-full lg:w-72">
                        <Search
                            size={16}
                            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--text-muted)]"
                        />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search articles or tags..."
                            aria-label="Search blog articles"
                            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)]/70 transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                        />
                    </div>
                </div>

                {/* Category Filters */}
                <div className="mb-10 flex flex-wrap gap-2">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setActiveCategory(cat)}
                            className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                                activeCategory === cat ? 'btn-primary-motion' : 'btn-outline-motion'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* All Articles Grid */}
                <Motion.div layout className="grid gap-6 md:grid-cols-2">
                    <AnimatePresence mode="popLayout">
                        {filteredPosts.map((post) => (
                            <Motion.div
                                key={post.id}
                                layout
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <Link to={`/blog/${post.id}`} data-cursor-text="READ" className="block h-full">
                                    <MotionCard className="group flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-sm sm:p-7">
                                        <div className="relative z-10">
                                            <div className="mb-4 flex items-center justify-between gap-3">
                                                <span className="font-mono-tech rounded-md border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 px-2.5 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                                                    {post.category}
                                                </span>
                                                <div className="font-mono-tech flex items-center gap-3 text-xs text-[var(--text-muted)]">
                                                    <span>{post.date}</span>
                                                    <span className="inline-flex items-center gap-1">
                                                        <Clock size={12} className="text-[var(--accent-secondary)]" />
                                                        {post.readTime}
                                                    </span>
                                                </div>
                                            </div>

                                            <h2 className="mb-3 text-xl font-bold text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent-primary)] sm:text-2xl">
                                                {post.title}
                                            </h2>

                                            <p className="mb-5 text-sm leading-relaxed text-[var(--text-muted)]">
                                                {post.summary}
                                            </p>
                                        </div>

                                        <div className="relative z-10 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
                                            <div className="flex flex-wrap gap-2">
                                                {post.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="font-mono-tech rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)]"
                                                    >
                                                        #{tag}
                                                    </span>
                                                ))}
                                            </div>

                                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] transition-transform duration-200 group-hover:translate-x-1">
                                                Read <ArrowUpRight size={14} />
                                            </span>
                                        </div>
                                    </MotionCard>
                                </Link>
                            </Motion.div>
                        ))}
                    </AnimatePresence>
                </Motion.div>

                {posts.length > 0 && filteredPosts.length === 0 && (
                    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-14 text-center">
                        <BookOpen className="mx-auto mb-3 h-7 w-7 text-[var(--accent-secondary)]" />
                        <p className="text-sm font-medium text-[var(--text-muted)]">
                            No articles match your search.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default BlogPage;
