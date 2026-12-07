import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
    const dotRef = useRef(null);
    const ringRef = useRef(null);
    const pulseRef = useRef(null);
    const [enabled, setEnabled] = useState(false);
    const [hoverState, setHoverState] = useState('default'); // 'default' | 'pointer' | 'card'
    const [cursorText, setCursorText] = useState('');

    useEffect(() => {
        const isFinePointer = window.matchMedia('(pointer: fine)').matches;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!isFinePointer || reducedMotion) return;

        setEnabled(true);

        const dot = dotRef.current;
        const ring = ringRef.current;
        const pulse = pulseRef.current;
        if (!dot || !ring || !pulse) return;

        const xDot = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' });
        const yDot = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' });
        const xRing = gsap.quickTo(ring, 'x', { duration: 0.32, ease: 'power3.out' });
        const yRing = gsap.quickTo(ring, 'y', { duration: 0.32, ease: 'power3.out' });

        const handleMouseMove = (e) => {
            xDot(e.clientX);
            yDot(e.clientY);
            xRing(e.clientX);
            yRing(e.clientY);
        };

        const handleMouseOver = (e) => {
            const target = e.target;
            if (!(target instanceof Element)) return;

            const textEl = target.closest('[data-cursor-text]');
            const customLabel = textEl?.getAttribute('data-cursor-text') || '';

            if (target.closest('a, button, input, textarea, [role="button"]')) {
                setHoverState('pointer');
                setCursorText(customLabel);
            } else if (target.closest('[data-cursor="card"]')) {
                setHoverState('card');
                setCursorText(customLabel);
            } else {
                setHoverState('default');
                setCursorText('');
            }
        };

        const handleMouseDown = (e) => {
            gsap.set(pulse, {
                x: e.clientX,
                y: e.clientY,
                scale: 0.4,
                opacity: 0.85,
            });
            gsap.to(pulse, {
                scale: 2.4,
                opacity: 0,
                duration: 0.45,
                ease: 'power2.out',
            });
            gsap.to(ring, {
                scale: 0.82,
                duration: 0.12,
                yoyo: true,
                repeat: 1,
                ease: 'power2.out',
            });
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        window.addEventListener('mouseover', handleMouseOver, { passive: true });
        window.addEventListener('mousedown', handleMouseDown);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseover', handleMouseOver);
            window.removeEventListener('mousedown', handleMouseDown);
        };
    }, []);

    if (!enabled) return null;

    const showLabel = Boolean(cursorText);

    return (
        <>
            {/* Click ripple */}
            <div
                ref={pulseRef}
                aria-hidden="true"
                className="pointer-events-none fixed top-0 left-0 z-[9998] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--accent-secondary)] opacity-0"
            />

            {/* Trailing interactive ring */}
            <div
                ref={ringRef}
                aria-hidden="true"
                className={`pointer-events-none fixed top-0 left-0 z-[9999] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,border-color,background-color] duration-200 ${
                    showLabel
                        ? 'h-14 w-14 border-[var(--accent-primary)] bg-[var(--accent-primary)]/90 text-white shadow-lg'
                        : hoverState === 'pointer'
                          ? 'h-12 w-12 border-[var(--accent-secondary)] bg-[var(--accent-secondary)]/12'
                          : hoverState === 'card'
                            ? 'h-14 w-14 border-[var(--accent-primary)] bg-[var(--accent-primary)]/10'
                            : 'h-8 w-8 border-[var(--accent-primary)]/75'
                }`}
            >
                {showLabel && (
                    <span className="font-mono-tech text-[10px] font-bold tracking-wider uppercase">
                        {cursorText}
                    </span>
                )}
            </div>

            {/* Center dot */}
            <div
                ref={dotRef}
                aria-hidden="true"
                className={`pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,opacity,background-color] duration-150 ${
                    showLabel
                        ? 'h-0 w-0 opacity-0'
                        : hoverState === 'pointer'
                          ? 'h-2 w-2 bg-[var(--accent-secondary)]'
                          : 'h-1.5 w-1.5 bg-[var(--accent-primary)]'
                }`}
            />
        </>
    );
};

export default CustomCursor;
