"use client";

import { Fragment, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type DeliverItem = {
  number: string;
  title: string;
  shortText: string;
  detailedText: string;
};

const content = {
  intro: {
    heading: [
      { text: "Inputs in.", accent: false },
      { text: "Impact out.", accent: true },
    ],
    body: "Whether we’re embedding a fractional executive or building an SROI framework, every engagement follows the same discipline: start with your reality - not a templated framework - and work backward from the outcomes that actually move your metrics.",
  },
  stages: [
    {
      number: "01",
      title: "Inputs",
      items: ["Business context", "Data", "Stakeholder interviews"],
    },
    {
      number: "02",
      title: "Outputs",
      items: ["Strategic findings", "Recommendations", "Frameworks"],
    },
    {
      number: "03",
      title: "Outcomes",
      items: ["Implemented changes", "Operational shifts", "Capability building"],
    },
    {
      number: "04",
      title: "Impact",
      items: ["Measurable business results", "Validated ROI"],
    },
  ],
  pills: [
    "Lower CAC",
    "Increased efficiency",
    "Funder-grade evidence",
    "Long-term resilience",
    "Reduced burn",
  ],
  delivers: {
    heading: [
      { text: "What every Huxley Advisory", accent: false },
      { text: "engagement delivers.", accent: "last" as const },
    ],
    items: [
      {
        number: "01",
        title: "Senior in the room.",
        shortText: "A senior operator with their name on the outcome.",
        detailedText: "A senior operator with their name on the outcome - embedded, accountable, and present when decisions are made. We don't delegate to juniors or send slide decks from a distance; we're in the trenches with you.",
      },
      {
        number: "02",
        title: "Outcomes you can defend.",
        shortText: "Every deliverable produces a number, a narrative, or a framework.",
        detailedText: "Every deliverable produces a number, a narrative, or a framework that holds up in front of a board, a funder, or a sceptical CFO. We build the evidence so you can defend the investment with confidence.",
      },
      {
        number: "03",
        title: "A sharper team at the end.",
        shortText: "Capability transfer is a core deliverable, not a courtesy.",
        detailedText: "Capability transfer is a core deliverable, not a courtesy. Your team leaves the engagement more capable than when we arrived, equipped with the tools and frameworks to sustain the momentum.",
      },
    ] as DeliverItem[],
  },
};

type HeadingPart = { text: string; accent: boolean | "last" };

type HeadingProps = {
  parts: readonly HeadingPart[];
  inline?: boolean;
};

function Heading({ parts, inline = false }: HeadingProps) {
  return (
    <>
      {parts.map((part, partIndex) => (
        <Fragment key={part.text}>
          <span className={inline ? "block sm:inline" : "block"}>
            {part.text.split(" ").map((word, index, all) => {
              const accent =
                part.accent === true ||
                (part.accent === "last" && index === all.length - 1);
              return (
                <Fragment key={`${word}-${index}`}>
                  <span className="inline-block overflow-hidden pb-[0.1em] align-top">
                    <span
                      data-word
                      className={`inline-block ${accent ? "text-moss" : ""}`}
                    >
                      {word}
                    </span>
                  </span>
                  {index < all.length - 1 ? " " : null}
                </Fragment>
              );
            })}
          </span>
          {inline && partIndex < parts.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

function pick<T extends Element = HTMLElement>(
  selector: string,
  scope: Element | null,
): T[] {
  return scope ? Array.from(scope.querySelectorAll<T>(selector)) : [];
}

export default function Method() {
  const root = useRef<HTMLElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const stages = useRef<HTMLOListElement>(null);
  const pills = useRef<HTMLUListElement>(null);
  const deliverHead = useRef<HTMLDivElement>(null);
  const deliverList = useRef<HTMLUListElement>(null);
  
  const [expandedCard, setExpandedCard] = useState<number | null>(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-method-content]", { visibility: "visible" });

        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: intro.current, start: "top 85%", once: true },
          })
          .from(pick("[data-word]", intro.current), {
            yPercent: 115,
            duration: 1.1,
            stagger: 0.08,
          })
          .from("[data-intro-text]", { y: 24, opacity: 0, duration: 0.9 }, 0.3);

        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: stages.current, start: "top 85%", once: true },
          })
          .from(pick("[data-stage]", stages.current), {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.12,
            clearProps: "transform,opacity",
          })
          .from(
            pick("[data-connector]", stages.current),
            { scaleX: 0, duration: 1.1, stagger: 0.18, ease: "power3.inOut" },
            0.3,
          );

        gsap.from(pick("[data-pill]", pills.current), {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: "power4.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: pills.current, start: "top 92%", once: true },
        });

        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: {
              trigger: deliverHead.current,
              start: "top 88%",
              once: true,
            },
          })
          .from(pick("[data-word]", deliverHead.current), {
            yPercent: 115,
            duration: 1.1,
            stagger: 0.05,
          });

        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: {
              trigger: deliverList.current,
              start: "top 88%",
              once: true,
            },
          })
          .from(pick("[data-card]", deliverList.current), {
            y: 70,
            opacity: 0,
            duration: 1,
            stagger: 0.12,
            clearProps: "transform,opacity",
          });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-method-content]", { visibility: "visible" });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="method"
      ref={root}
      className="bg-paper pb-16 pt-24 sm:pb-20 lg:pb-28 lg:pt-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div ref={intro} data-method-content className="invisible">
          <h2 className="font-display text-[clamp(2.25rem,5.4vw,5.25rem)] font-bold leading-[1.02] tracking-[-0.04em] text-ink">
            <Heading parts={content.intro.heading} inline />
          </h2>
          <p
            data-intro-text
            className="mt-5 max-w-2xl text-base font-semibold leading-relaxed text-graphite sm:text-lg lg:text-xl"
          >
            {content.intro.body}
          </p>
        </div>

        <ol
          ref={stages}
          className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-x-8"
        >
          {content.stages.map((stage, index) => (
            <li
              key={stage.title}
              data-stage
              data-method-content
              className="group invisible"
            >
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-moss lg:text-base">
                  Stage {stage.number}
                </span>
                {index < content.stages.length - 1 ? (
                  <span
                    data-connector
                    aria-hidden="true"
                    className="hidden h-[1px] flex-1 origin-left bg-gradient-to-r from-ink/15 to-moss/40 lg:block relative"
                  >
                    <svg
                      className="absolute -right-1 -top-[3.5px] h-2 w-2 text-moss/60"
                      viewBox="0 0 8 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M1 4H7M7 4L4 1M7 4L4 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                ) : null}
              </div>
              <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink transition-colors duration-300 group-hover:text-moss lg:text-4xl xl:text-5xl">
                {stage.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-1">
                {stage.items.map((item) => (
                  <li
                    key={item}
                    className="text-base font-semibold leading-snug text-graphite lg:text-lg"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <ul ref={pills} className="mt-10 flex flex-wrap gap-2 lg:mt-14">
          {content.pills.map((pill) => (
            <li
              key={pill}
              data-pill
              data-method-content
              className="invisible rounded-full border border-ink/20 bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-300 hover:border-moss hover:bg-moss hover:text-paper lg:text-base"
            >
              {pill}
            </li>
          ))}
        </ul>

        <div className="mt-20 lg:mt-28">
          <div ref={deliverHead} data-method-content className="invisible">
            <h2 className="max-w-3xl font-display text-[clamp(2rem,4.2vw,4rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
              <Heading parts={content.delivers.heading} />
            </h2>
          </div>

          <ul
            ref={deliverList}
            className="mt-10 flex flex-col gap-4 lg:mt-14 lg:h-[380px] lg:flex-row lg:items-stretch lg:gap-4"
          >
            {content.delivers.items.map((item, index) => {
              const isExpanded = expandedCard === index;
              return (
                <li
                  key={item.title}
                  data-card
                  data-method-content
                  className={`invisible group relative flex flex-col overflow-hidden rounded-[1.5rem] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isExpanded
                      ? "lg:flex-[2] bg-white shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-ink/5"
                      : "lg:flex-1 bg-gradient-to-b from-white to-paper/40 shadow-sm border border-ink/10 hover:border-moss/30 hover:shadow-md"
                  }`}
                  onMouseEnter={() => setExpandedCard(index)}
                  onFocus={() => setExpandedCard(index)}
                  tabIndex={0}
                >
                  <div
                    className={`absolute top-0 left-0 right-0 h-1.5 transition-colors duration-500 ${
                      isExpanded ? "bg-moss" : "bg-transparent group-hover:bg-moss/30"
                    }`}
                  />

                  <div className="flex flex-1 flex-col p-6 lg:p-8">
                    <div className="pb-4">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-display text-lg font-bold transition-all duration-500 ${
                          isExpanded
                            ? "bg-moss text-white shadow-md shadow-moss/20"
                            : "bg-ink/5 text-ink/40 group-hover:bg-moss/10 group-hover:text-moss"
                        }`}
                      >
                        {item.number}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink lg:text-3xl">
                      {item.title}
                    </h3>
                    
                    <p className="mt-2 text-lg font-semibold leading-snug text-graphite lg:text-xl">
                      {item.shortText}
                    </p>

                    <div
                      className={`mt-4 flex-1 text-base font-medium leading-relaxed text-graphite/80 transition-all duration-700 ${
                        isExpanded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 lg:pointer-events-none"
                      }`}
                    >
                      {item.detailedText}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}