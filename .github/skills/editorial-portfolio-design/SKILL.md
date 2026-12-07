---
name: editorial-portfolio-design
description: Design and refactor React portfolio UIs with a human-crafted, editorial aesthetic—strict minimal color palette (monochrome + #FF4062 accent), subtle background patterns, and purposeful tactile motion.
---

# Editorial Portfolio Design System

- **Color Discipline:** Monochrome neutrals (`#FAFAFA` / `#FFFFFF` light, `#09090B` / `#111114` dark) with `#FF4062` reserved strictly for interactive intent (button borders/hovers, active indicators, focus rings, editorial index numbers).
- **Background Pattern:** Subtle architectural hairline grid + dot intersections at low opacity, masked at the edges.
- **Purposeful Motion:** `motion/react` with `[0.22, 1, 0.36, 1]` easing, `MotionConfig reducedMotion="user"`, once-only scroll reveals, and crisp hover/press states.
- **Anti-AI-Slop:** No glowing blur blobs, no rainbow pill clouds, no heavy drop shadows, no generic SaaS gradients.
