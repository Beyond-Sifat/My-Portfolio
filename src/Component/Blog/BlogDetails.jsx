import { ArrowLeft, BookOpen, Calendar, Clock } from 'lucide-react';
import { motion as Motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';

const BlogDetails = () => {
    const { id } = useParams();
    const [post, setPost] = useState(null);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        fetch('/blog.json')
            .then((res) => res.json())
            .then((data) => {
                const found = data.find((item) => parseInt(item.id, 10) === parseInt(id, 10));
                setPost(found);
            })
            .catch((err) => console.error('Error loading article:', err));
    }, [id]);

    if (!post) {
        return (
            <section className="flex min-h-[75vh] items-center justify-center px-6">
                <div className="text-center">
                    <BookOpen className="mx-auto mb-4 h-8 w-8 animate-pulse text-[var(--accent-primary)]" />
                    <p className="font-mono-tech text-sm text-[var(--text-muted)]">Loading article...</p>
                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen py-16 md:py-24">
            <div className="mx-auto max-w-3xl px-6">
                <div className="mb-10 flex flex-wrap items-center gap-3">
                    <Link
                        to="/blog"
                        className="btn-primary-motion inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold"
                    >
                        <ArrowLeft size={15} />
                        All Articles
                    </Link>
                    <Link
                        to="/"
                        className="btn-outline-motion inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold"
                    >
                        Home
                    </Link>
                </div>

                <Motion.article
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-md sm:p-10"
                >
                    <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className="font-mono-tech rounded-md border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                            {post.category}
                        </span>
                        <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                            <Calendar size={13} className="text-[var(--accent-secondary)]" />
                            {post.date}
                        </span>
                        <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                            <Clock size={13} className="text-[var(--accent-primary)]" />
                            {post.readTime}
                        </span>
                    </div>

                    <h1 className="mb-5 text-3xl font-bold leading-tight text-[var(--text-primary)] sm:text-4xl">
                        {post.title}
                    </h1>

                    <p className="mb-8 border-b border-[var(--border-hairline)] pb-6 text-base font-medium leading-relaxed text-[var(--text-muted)] sm:text-lg">
                        {post.summary}
                    </p>

                    <div className="space-y-5 text-base leading-relaxed text-[var(--text-primary)]">
                        {post.content.map((paragraph, idx) => (
                            <p key={idx} className="text-[var(--text-muted)]">
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    <div className="mt-8 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-6">
                        {post.tags.map((tag) => (
                            <span
                                key={tag}
                                className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                </Motion.article>
            </div>
        </section>
    );
};

export default BlogDetails;
