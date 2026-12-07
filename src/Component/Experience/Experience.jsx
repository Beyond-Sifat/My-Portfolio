import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Calendar, CheckCircle2, Globe, MapPin } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import MotionCard from "../MotionCard";

gsap.registerPlugin(ScrollTrigger);

{
  /*//  ============================================================================
//  PENDING CONTRACT ROLE (Uncomment and prepend to `experiences` once signed)
//  ============================================================================
// const digispertContractRole = {
//   id: "digispert-contract",
//   role: "Frontend Developer (Contract)",
//   company: "Digispert Technology Limited",
//   location: "Lagos, Nigeria (Remote)",
//   duration: "October 2026 - Present",
//   periodBadge: "Contract · Current",
//   status: "current",
//   workType: "Remote",
//   summary:
//     "Continuing with Digispert Technology Limited on a contract basis, shipping web interfaces and Flutter mobile features.",
//   highlights: [
//     "Delivering production frontend modules and Flutter mobile app updates.",
//     "Coordinating sprints, tasks, and QA workflows via Jira and ClickUp.",
//   ],
//   tools: ["React", "Flutter", "Tailwind CSS", "Jira", "ClickUp"],
// };
*/
}

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  //   useEffect(() => {
  //     fetch("/experience.json")
  //       .then((res) => res.json())
  //       .then((data) => {
  //         // To activate the Digispert contract role later, uncomment `digispertContractRole` above and use:
  //         setExperiences([digispertContractRole, ...data]);
  //       })
  //       .catch((err) => console.error("Error loading experience:", err));
  //   }, []);

  useEffect(() => {
    let isMounted = true;
    fetch("/experience.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (isMounted && Array.isArray(data)) {
          setExperiences(data);
        }
      })
      .catch((err) => console.error("Error loading experience:", err));
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (experiences.length === 0) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".exp-timeline",
              start: "top 75%",
              end: "bottom 70%",
              scrub: 0.6,
            },
          },
        );
      }

      gsap.from(".exp-item-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.16,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".exp-timeline",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [experiences]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="border-t border-[var(--border-hairline)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech mb-2 text-xs font-semibold tracking-widest text-[var(--accent-primary)] uppercase">
              02 // Experience
            </p>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl md:text-5xl">
              Work Experience
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-muted)]">
            Hands-on industry experience across remote web &amp; Flutter mobile
            teams, agile sprints, and part-time engineering.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="exp-timeline relative pl-6 sm:pl-10">
          {/* Static track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-[2px] bg-[var(--border-hairline)] sm:left-[15px]"
          />
          {/* Scroll-animated progress track */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-[2px] origin-top bg-gradient-to-b from-[var(--accent-primary)] to-[var(--accent-secondary)] sm:left-[15px]"
          />

          <div className="space-y-8">
            {experiences.map((exp) => {
              const isCurrent = exp.status === "current";
              return (
                <div key={exp.id} className="exp-item-reveal relative">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-7 -left-6 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-10 ${
                      isCurrent
                        ? "border-[var(--accent-primary)] bg-[var(--bg-base)]"
                        : "border-[var(--accent-secondary)] bg-[var(--accent-secondary)]"
                    }`}
                  >
                    {isCurrent && (
                      <span className="h-2 w-2 animate-ping rounded-full bg-[var(--accent-primary)]" />
                    )}
                  </span>

                  <MotionCard className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-md sm:p-8">
                    <div className="relative z-10">
                      {/* Top Meta Row */}
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={`font-mono-tech inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                              isCurrent
                                ? "border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]"
                                : "border border-[var(--accent-secondary)]/40 bg-[var(--accent-secondary)]/10 text-[var(--accent-secondary)]"
                            }`}
                          >
                            <Briefcase size={12} />
                            {exp.periodBadge}
                          </span>

                          <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-xs text-[var(--text-muted)]">
                            <Globe size={12} />
                            {exp.workType}
                          </span>
                        </div>

                        <div className="font-mono-tech tabular-nums flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                          <Calendar
                            size={14}
                            className="text-[var(--accent-primary)]"
                          />
                          <span>{exp.duration}</span>
                        </div>
                      </div>

                      {/* Role & Company */}
                      <h3 className="mb-1 text-2xl font-bold text-[var(--text-primary)]">
                        {exp.role}
                      </h3>

                      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                        <span className="font-semibold text-[var(--accent-primary)]">
                          {exp.company}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                          <MapPin size={14} />
                          {exp.location}
                        </span>
                      </div>

                      <p className="mb-5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                        {exp.summary}
                      </p>

                      {/* Highlights */}
                      <ul className="mb-6 space-y-2.5">
                        {exp.highlights.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]"
                          >
                            <CheckCircle2
                              size={16}
                              className="mt-0.5 shrink-0 text-[var(--accent-primary)]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tools & Stack */}
                      <div className="flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-4">
                        {exp.tools.map((tool) => (
                          <span
                            key={tool}
                            className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </MotionCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
