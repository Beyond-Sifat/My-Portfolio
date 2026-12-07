# Beyond Sifat — Developer Portfolio

An interactive, motion-driven developer portfolio built with **React 19**, **Tailwind CSS v4**, **GSAP**, **Lenis**, **Motion**, and **React Parallax Tilt**.

## Features

- **Interactive Canvas Background & Custom Cursor**: Constellation particle network with cursor repulsion, ambient radial spotlight, custom trailing ring (`gsap.quickTo`), contextual hover labels (`VIEW`, `READ`, `LIVE`), and click ripple effects.
- **Smooth Scroll & Scroll Choreography**: `Lenis` smooth scrolling synced with `GSAP ScrollTrigger` and a top spring-smoothed scroll progress bar.
- **3D Tilt & Spotlight Cards**: Interactive 3D perspective tilt, glare, and cursor-tracking radial spotlight across Experience, Skills, Education, Projects, Blog, and Contact cards.
- **Work Experience Timeline**: Scroll-animated vertical timeline loaded from `public/experience.json` (featuring Digispert Technology Limited internship & part-time developer slot, plus a commented-out contract role ready to activate).
- **Interactive Skills Showcase**: Filterable skill grid (`Frontend`, `Backend & DB`, `Mobile & Tools`) with live detail spotlight + toggleable dual-direction marquee view, including **Flutter**, **Jira**, and **ClickUp**.
- **Filterable Projects & Detail Pages**: Category filter tabs (`All`, `MERN`, `Next.js`, `Full-Stack`) backed by `public/project.json` with dedicated `/projectsDetails/:id` pages.
- **Tech & Dev Blog**: Filterable articles backed by `public/blog.json` with dedicated `/blog/:id` reader pages.
- **Light & Dark Theme + Contact Form**: Persistent light/dark mode toggle and EmailJS-powered contact form.

## Tech Stack

- **Core**: React 19, Vite 7, React Router 7
- **Styling**: Tailwind CSS v4
- **Animation & Interaction**: GSAP (`ScrollTrigger`), Lenis, Motion (`motion/react`), `react-parallax-tilt`, `react-fast-marquee`
- **Icons & Email**: `lucide-react`, `@emailjs/browser`

## Data Customization (JSON)

Edit these files in `public/` to update portfolio content without touching component code:

- `public/experience.json` — Work experience entries (update `[Update Company Name]` for your current part-time role; uncomment `digispertContractRole` in `src/Component/Experience/Experience.jsx` when your contract agreement is active).
- `public/project.json` — Portfolio projects, categories, tech tags, and links.
- `public/blog.json` — Tech news & engineering blog posts.

## Getting Started

```bash
npm install
npm run dev
```

### Build & Lint

```bash
npm run build
npm run lint
```
