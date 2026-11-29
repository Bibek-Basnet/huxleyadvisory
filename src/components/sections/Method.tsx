"use client";

import { Fragment, useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

const content = {
  heading: "How it works.",
  tracks: [
    {
      title: "A strategic plan",
      steps: [
        {
          title: "Listen",
          text: "We spend time with you, your team, your numbers and your customers.",
        },
        {
          title: "Plan",
          text: "We agree a simple plan: clear priorities, and who owns what.",
        },
        {
          title: "Implement",
          text: "We help your team put it into action, set up the tracking and keep momentum.",
        },
        {
          title: "Review",
          text: "Regular check-ins to measure progress and adjust the plan as things change.",
        },
      ],
    },
    {
      title: "A part-time senior leader",
      steps: [
        {
          title: "Scope",
          text: "We agree the role, the days and what success looks like.",
        },
        {
          title: "Lead",
          text: "We join your team one to three days a week and own the results.",
        },
        {
          title: "Hand over",
          text: "When the job is done or you're ready to hire, we hand over properly.",
        },
        {
          title: "Stay on call",
          text: "Still here after we step back, for advice, check-ins or extra help when you need it.",
        },
      ],
    },
  ],
  both: {
    lead: "Doing both?",
    text: "We write the plan, then stay on to lead it.",
    link: { label: "Have a chat", href: "/#contact" },
  },
} as const;

function pick<T extends Element = HTMLElement>(
  selector: string,
  scope: Element | null,
): T[] {
  return scope ? Array.from(scope.querySelectorAll<T>(selector)) : [];
}

export default function Method() {
  const root = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const band = useRef<HTMLDivElement>(null);
  const words = content.heading.split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-method-content]", { visibility: "visible" });

        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: head.current, start: "top 85%", once: true },
          })
          .from(pick("[data-word]", head.current), {
            yPercent: 115,
            duration: 1.1,
            stagger: 0.08,
          });

        pick("[data-track]", root.current).forEach((track) => {
          gsap.from(track, {
            y: 60,
            opacity: 0,
            duration: 1.1,
            ease: "power4.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: track, start: "top 88%", once: true },
          });
        });

        pick("[data-step]", root.current).forEach((step) => {
          const node = step.querySelector<HTMLElement>("[data-node]");
          const body = step.querySelector<HTMLElement>("[data-step-body]");
          const fill = step.querySelector<HTMLElement>("[data-seg-fill]");

          if (body) {
            gsap.from(body, {
              y: 28,
              opacity: 0,
              duration: 0.9,
              ease: "power4.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: step, start: "top 88%", once: true },
            });
          }

          ScrollTrigger.create({
            trigger: step,
            start: "top 62%",
            onEnter: () => {
              if (node) node.dataset.active = "true";
            },
            onLeaveBack: () => {
              if (node) node.dataset.active = "false";
            },
          });

          if (fill) {
            gsap.fromTo(
              fill,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: step,
                  start: "top 62%",
                  end: "bottom 62%",
                  scrub: 0.4,
                },
              },
            );
          }
        });

        gsap.from(pick("[data-band-line]", band.current), {
          y: 24,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power4.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: band.current, start: "top 95%", once: true },
        });

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-method-content]", { visibility: "visible" });
        pick("[data-node]", root.current).forEach((node) => {
          node.dataset.active = "true";
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="method"
      ref={root}
      className="bg-paper py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div ref={head} data-method-content className="invisible">
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.035em] text-ink">
            {words.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span className="inline-block overflow-hidden pb-[0.1em] align-top">
                  <span
                    data-word
                    className={`inline-block ${
                      index === words.length - 1 ? "text-moss" : ""
                    }`}
                  >
                    {word}
                  </span>
                </span>
                {index < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h2>
        </div>

        <div className="mt-8 grid gap-4 lg:mt-12 lg:grid-cols-2 lg:grid-rows-[auto_repeat(4,auto)] lg:gap-x-5 lg:gap-y-0">
          {content.tracks.map((track) => (
            <article
              key={track.title}
              data-track
              data-method-content
              className="invisible flex flex-col rounded-[1.5rem] border border-ink/10 bg-white p-6 sm:p-8 lg:row-span-5 lg:grid lg:grid-rows-subgrid lg:p-10"
            >
              <h3 className="pb-8 font-display text-3xl font-bold tracking-tight text-ink lg:text-4xl">
                {track.title}
              </h3>

              <ol className="lg:row-span-4 lg:grid lg:grid-rows-subgrid">
                {track.steps.map((step, index) => (
                  <li
                    key={step.title}
                    data-step
                    className="group relative grid grid-cols-[2.5rem_1fr] gap-x-5 pb-8 last:pb-0"
                  >
                    <span
                      data-node
                      data-active="false"
                      className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink/15 bg-white text-sm font-bold text-ink transition-colors duration-500 group-hover:border-accent data-[active=true]:border-accent data-[active=true]:bg-accent data-[active=true]:text-paper"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {index < track.steps.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 left-[calc(1.25rem-1px)] top-11 w-0.5 bg-ink/10"
                      >
                        <span
                          data-seg-fill
                          className="block h-full w-full origin-top bg-accent [transform:scaleY(0)] motion-reduce:[transform:none]"
                        />
                      </span>
                    ) : null}

                    <div data-step-body className="pt-1.5">
                      <h4 className="font-display text-xl font-bold tracking-tight text-ink transition-colors duration-300 group-hover:text-moss lg:text-2xl">
                        {step.title}
                      </h4>
                      <p className="mt-1.5 text-base font-normal leading-relaxed text-graphite lg:text-lg">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>

        <div
          ref={band}
          data-method-content
          className="invisible mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-4 lg:mt-10"
        >
          <p
            data-band-line
            className="text-base font-normal text-graphite lg:text-lg"
          >
            <span className="font-semibold text-moss">{content.both.lead}</span>{" "}
            {content.both.text}
          </p>
          <Link
            data-band-line
            href={content.both.link.href}
            className="w-fit text-base font-semibold text-ink underline decoration-ink/30 decoration-1 underline-offset-4 transition-colors duration-300 hover:decoration-moss focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:text-lg"
          >
            {content.both.link.label}
          </Link>
        </div>
      </div>
    </section>
  );
}