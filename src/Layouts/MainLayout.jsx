import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { MotionConfig, motion as Motion, useScroll, useSpring } from 'motion/react';
import React, { useEffect } from 'react';
import { Outlet } from 'react-router';
import CustomCursor from '../Component/CustomCursor';
import InteractiveBackground from '../Component/InteractiveBackground';
import Navbar from '../Component/Navbar';

gsap.registerPlugin(ScrollTrigger);

const MainLayout = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 26,
        restDelta: 0.001,
    });

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const lenis = new Lenis({
            duration: 1.1,
            smoothWheel: true,
            wheelMultiplier: 0.95,
        });

        lenis.on('scroll', ScrollTrigger.update);

        const tick = (time) => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(tick);
            lenis.destroy();
        };
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <div className="relative min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
                {/* Scroll Progress Bar */}
                <Motion.div
                    aria-hidden="true"
                    style={{ scaleX }}
                    className="fixed top-0 right-0 left-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
                />

                <CustomCursor />
                <InteractiveBackground />

                <div className="relative z-10">
                    <Navbar />
                    <Outlet />
                </div>
            </div>
        </MotionConfig>
    );
};

export default MainLayout;
