"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const processes = [
  {
    number: "01",
    title: "Discover",
    timeline: "Day 1",
    description:
      "We learn your business, your buyers, and your competition. Focused discovery sessions, analytics review, competitor audit, and user research form the foundation every decision is built on.",
    deliverable: "Discovery brief, competitive audit, agreed KPIs.",
    need: "Brand assets, analytics access, core positioning files.",
  },
  {
    number: "02",
    title: "Strategy",
    timeline: "Day 2–3",
    description:
      "Data from discovery shapes the site architecture, content hierarchy, and conversion strategy. We define the user journey, lock in the technical stack, and align on the launch roadmap.",
    deliverable:
      "Sitemap, user journey map, technical specification, content brief.",
    need: "Rapid feedback approval, content draft sign-offs.",
  },
  {
    number: "03",
    title: "Design",
    timeline: "Day 3–5",
    description:
      "Wireframes first, high-fidelity design second. We share each phase for quick review before advancing. The design system built here becomes the foundation for every page.",
    deliverable:
      "Wireframes, design system, full high-fidelity mockups in Figma.",
    need: "Design approval, confirmation of tech stack paths.",
  },
  {
    number: "04",
    title: "Build",
    timeline: "Day 5–8",
    description:
      "Development starts from an approved design. We build in rapid daily sprint cycles with live staging reviews, so you see real progress every step of the way.",
    deliverable: "Staging site, code repository, CMS configuration.",
    need: "Copy review & integration credentials.",
  },
  {
    number: "05",
    title: "Launch & Optimize",
    timeline: "Day 8–10",
    description:
      "We launch your website within 7–10 days, monitor performance, fix issues, and continuously improve the experience based on real user behavior and conversion data.",
    deliverable:
      "Production launch, analytics setup, performance optimization.",
    need: "Final approval, domain access, analytics confirmation.",
  },
];

const Process = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      /* =====================================================
         DESKTOP / TABLET
      ===================================================== */
      mm.add("(min-width: 768px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".process-card", section);
        if (!cards.length) return;

        gsap.set(cards, {
          position: "absolute",
          inset: 0,
        });

        gsap.set(cards[0], {
          y: 0,
          opacity: 1,
          scale: 1,
          zIndex: cards.length,
        });

        gsap.set(cards.slice(1), {
          y: 45,
          opacity: 0,
          scale: 0.975,
          zIndex: 1,
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => {
              const viewportHeight = window.innerHeight;
              return `+=${Math.max(viewportHeight * 2.8, cards.length * 320)}`;
            },
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (!progressRef.current) return;
              gsap.set(progressRef.current, {
                scaleX: self.progress,
              });
            },
          },
        });

        cards.forEach((card, index) => {
          if (index === 0) return;

          const previousCard = cards[index - 1];
          const label = `step-${index}`;

          timeline.to(
            previousCard,
            {
              y: -45,
              opacity: 0,
              scale: 0.975,
              duration: 0.8,
              ease: "power2.inOut",
            },
            label
          );

          timeline.to(
            card,
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.8,
              ease: "power2.out",
            },
            label
          );
        });

        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      });

      /* =====================================================
         MOBILE
      ===================================================== */
      mm.add("(max-width: 767px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".process-card", section);

        gsap.set(cards, {
          clearProps: "position,inset,scale,zIndex",
        });

        cards.forEach((card) => {
          gsap.fromTo(
            card,
            {
              y: 35,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        w-full
        overflow-hidden
        bg-text
        text-background
        px-5
        py-16
        sm:px-6
        sm:py-20
        md:flex
        md:h-screen
        md:flex-col
        md:px-0
        md:pt-8
        md:pb-10
        lg:pt-10
        lg:pb-11
        xl:pt-10
        xl:pb-12
      "
    >
      {/* =================================================
          HEADER (Single shared responsive header)
      ================================================= */}
      <div
        className="
          mb-10
          shrink-0
          sm:mb-12
          md:mx-auto
          md:mb-0
          md:w-[88%]
          md:max-w-[1400px]
        "
      >
        <span
          className="
            font-space-grotesk
            text-sm
            text-secondary
            lg:text-base
          "
        >
          Our Process
        </span>

        <h2
          className="
            mt-2
            font-space-grotesk
            text-4xl
            font-bold
            leading-[0.95]
            sm:text-5xl
            lg:text-5xl
            xl:text-6xl
          "
        >
          How We Build
        </h2>

        <p
          className="
            mt-3
            max-w-xl
            font-space-grotesk
            text-sm
            leading-relaxed
            text-white/50
            lg:text-base
          "
        >
          A proven 7–10 day sprint process designed to turn your ideas into a
          website that performs, converts, and grows with your business.
        </p>
      </div>

      {/* =================================================
          CARDS (Single shared list for mobile + desktop)
      ================================================= */}
      <div
        className="
          w-full
          md:mx-auto
          md:mt-4
          md:min-h-0
          md:w-[88%]
          md:max-w-[1400px]
          md:flex-1
          lg:mt-5
        "
      >
        <div
          className="
            relative
            flex
            flex-col
            gap-5
            md:block
            md:h-full
            md:w-full
          "
        >
          {processes.map((process) => (
            <article
              key={process.number}
              className="
                process-card
                [&::-webkit-scrollbar]:hidden
                [-ms-overflow-style:none]
                [scrollbar-width:none]
                flex
                min-h-[380px]
                w-full
                flex-col
                justify-between
                overflow-hidden
                rounded-2xl
                border
                border-white/10
                bg-[#111111]
                p-6
                shadow-2xl
                sm:min-h-[420px]
                sm:p-7
                md:min-h-0
                md:h-full
                md:overflow-y-auto
                md:p-6
                lg:rounded-3xl
                lg:p-7
                xl:p-8
                2xl:p-10
              "
            >
              {/* CARD TOP */}
              <div>
                <div className="flex items-start justify-between gap-4 md:gap-6">
                  <div className="min-w-0">
                    <span
                      className="
                        font-space-grotesk
                        text-xs
                        tracking-widest
                        text-secondary
                        md:text-sm
                      "
                    >
                      {process.number}
                    </span>

                    <h3
                      className="
                        mt-1.5
                        font-space-grotesk
                        text-3xl
                        font-bold
                        leading-tight
                        sm:text-4xl
                        lg:text-4xl
                        xl:text-5xl
                      "
                    >
                      {process.title}
                    </h3>

                    <p
                      className="
                        mt-1.5
                        font-space-grotesk
                        text-xs
                        text-secondary
                        md:text-sm
                      "
                    >
                      {process.timeline}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div
                    className="
                      flex
                      h-9
                      w-9
                      flex-shrink-0
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-white/15
                      text-base
                      text-white/60
                      transition-all
                      duration-300
                      md:h-11
                      md:w-11
                      md:border-white/20
                      md:text-lg
                      md:text-white
                      hover:border-secondary
                      hover:bg-secondary
                      hover:text-white
                    "
                  >
                    ↗
                  </div>
                </div>

                {/* Description */}
                <p
                  className="
                    mt-4
                    max-w-3xl
                    font-space-grotesk
                    text-sm
                    leading-relaxed
                    text-white/60
                    sm:text-base
                    md:mt-4
                    lg:mt-5
                    lg:text-base
                    xl:text-lg
                  "
                >
                  {process.description}
                </p>
              </div>

              {/* CARD BOTTOM */}
              <div
                className="
                  mt-5
                  grid
                  grid-cols-1
                  gap-4
                  border-t
                  border-white/10
                  pt-4
                  md:mt-4
                  md:grid-cols-2
                  md:gap-6
                  md:pt-4
                  lg:mt-5
                  lg:gap-10
                  lg:pt-5
                "
              >
                {/* Deliverable */}
                <div>
                  <span
                    className="
                      font-space-grotesk
                      text-[10px]
                      uppercase
                      tracking-[0.18em]
                      text-secondary
                      md:text-xs
                    "
                  >
                    Deliverable
                  </span>

                  <p
                    className="
                      mt-1.5
                      max-w-xl
                      font-space-grotesk
                      text-sm
                      leading-relaxed
                      text-white/60
                      lg:mt-2
                      xl:text-base
                    "
                  >
                    {process.deliverable}
                  </p>
                </div>

                {/* What we need */}
                <div>
                  <span
                    className="
                      font-space-grotesk
                      text-[10px]
                      uppercase
                      tracking-[0.18em]
                      text-secondary
                      md:text-xs
                    "
                  >
                    What we need from you
                  </span>

                  <p
                    className="
                      mt-1.5
                      max-w-xl
                      font-space-grotesk
                      text-sm
                      leading-relaxed
                      text-white/60
                      lg:mt-2
                      xl:text-base
                    "
                  >
                    {process.need}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* =================================================
          DESKTOP PROGRESS BAR
      ================================================= */}
      <div
        className="
          hidden
          md:block
          md:absolute
          md:bottom-4
          md:left-[6%]
          md:right-[6%]
          z-40
          h-[2px]
          overflow-hidden
          bg-white/10
          lg:bottom-5
        "
      >
        <div
          ref={progressRef}
          className="
            h-full
            w-full
            origin-left
            scale-x-0
            bg-secondary
          "
        />
      </div>

      {/* =================================================
          MOBILE CTA
      ================================================= */}
      <div
        className="
          mt-12
          border-t
          border-white/10
          pt-7
          sm:mt-14
          md:hidden
        "
      >
        <p
          className="
            font-space-grotesk
            text-sm
            text-white/40
          "
        >
          Ready to launch in 7–10 days?
        </p>

        <Link
          href="/contact"
          className="
            mt-4
            inline-flex
            rounded-full
            bg-secondary
            px-6
            py-3
            font-space-grotesk
            text-sm
            text-white
            transition-opacity
            hover:opacity-90
          "
        >
          Start a Project →
        </Link>
      </div>
    </section>
  );
};

export default Process;
