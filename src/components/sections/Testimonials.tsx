"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

const content = {
  heading: "What clients say.",
  items: [
    {
      name: "Surfing for Farmers",
      service: "Impact and SROI",
      logo: "/logos/SFF.png",
      highlight: "measurable, transparent evidence",
      quote:
        "“When we needed to understand and communicate the real impact Surfing for Farmers was having on rural communities, Huxley Advisory delivered. Their impact and SROI reporting gave us genuine insight into our outcomes while providing our funding partners with the measurable, transparent evidence they needed. A collaborative, expert team - we wouldn’t hesitate to recommend them.”",
    },
    {
      name: "Amazonia",
      service: "Fractional Leadership",
      logo: "/logos/Amazonia.png",
      highlight: "clear, measurable go-to-market strategy",
      quote:
        "“Huxley Advisory helped us cut through the noise and focus on what truly mattered. They developed a clear, measurable go-to-market strategy that gave us real direction, and their fractional leadership approach meant we weren’t just getting advice - we were building genuine capability within our own team. They became a trusted extension of our business at exactly the right time.”",
    },
    {
      name: "NAOS",
      service: "Fractional Leadership",
      logo: "/logos/Naos.png",
      highlight: "senior-level expertise exactly when we needed it",
      quote:
        "“Huxley Advisory gave us the strategic foundation we needed to scale sustainably from the ground up. Their market blueprint brought clarity and confidence to our growth plans, and their fractional leadership model meant we had senior-level expertise exactly when we needed it - without the overhead. It freed us up to focus on what actually mattered.”",
    },
  ],
} as const;

const AUTOPLAY_SECONDS = 9;

function pick<T extends Element = HTMLElement>(
  selector: string,
  scope: Element | null | undefined,
): T[] {
  return scope ? Array.from(scope.querySelectorAll<T>(selector)) : [];
}

function toWords(quote: string, highlight: string) {
  const index = quote.indexOf(highlight);
  const segments =
    index === -1
      ? [{ text: quote, accent: false }]
      : [
          { text: quote.slice(0, index), accent: false },
          { text: highlight, accent: true },
          { text: quote.slice(index + highlight.length), accent: false },
        ];

  return segments.flatMap((segment) =>
    segment.text
      .split(" ")
      .filter(Boolean)
      .map((word) => ({ word, accent: segment.accent })),
  );
}

type LogoMarkProps = {
  name: string;
  src: string;
  padding: string;
};

function LogoMark({ name, src, padding }: LogoMarkProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="absolute inset-0 flex items-center justify-center px-2 text-center font-display text-sm font-bold leading-tight text-ink">
        {name}
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt=""
      fill
      sizes="(min-width: 1024px) 25vw, 33vw"
      onError={() => setFailed(true)}
      className={`object-contain mix-blend-multiply ${padding}`}
    />
  );
}

export default function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);

  const first = useRef(true);
  const previous = useRef(0);
  const bar = useRef<ReturnType<typeof gsap.fromTo> | null>(null);
  const inView = useRef(false);
  const hold = useRef(false);

  const words = content.heading.split(" ");

  const syncBar = () => {
    bar.current?.paused(!inView.current || hold.current);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-test-content]", { visibility: "visible" });

        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: head.current, start: "top 88%", once: true },
          })
          .from(pick("[data-word]", head.current), {
            yPercent: 115,
            duration: 1.1,
            stagger: 0.08,
          });

        const firstQuote = pick("[data-quote]", root.current)[0];

        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: stage.current, start: "top 85%", once: true },
          })
          .from(
            pick("[data-tab]", root.current),
            { y: 40, opacity: 0, duration: 0.9, stagger: 0.1, clearProps: "transform,opacity" },
            0,
          )
          .from(
            "[data-card]",
            { y: 60, opacity: 0, duration: 1.1, clearProps: "transform,opacity" },
            0.1,
          )
          .from(
            pick("[data-qword]", firstQuote),
            {
              y: 16,
              opacity: 0,
              duration: 0.7,
              stagger: 0.012,
              clearProps: "transform,opacity",
            },
            0.6,
          )
          .from(
            pick("[data-qmeta]", firstQuote),
            { y: 16, opacity: 0, duration: 0.7, clearProps: "transform,opacity" },
            0.9,
          );

        ScrollTrigger.create({
          trigger: root.current,
          start: "top 75%",
          end: "bottom 25%",
          onToggle: (self) => {
            inView.current = self.isActive;
            syncBar();
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-test-content]", { visibility: "visible" });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const quotes = pick("[data-quote]", el);
    const bars = pick("[data-bar]", el);

    if (!first.current) {
      const out = quotes[previous.current];
      const incoming = quotes[active];

      if (out && incoming && out !== incoming) {
        if (reduced) {
          gsap.set(out, { autoAlpha: 0 });
          gsap.set(incoming, { autoAlpha: 1 });
        } else {
          gsap.killTweensOf([out, incoming]);
          gsap.to(out, {
            autoAlpha: 0,
            y: -14,
            duration: 0.3,
            ease: "power2.in",
            onComplete: () => {
              gsap.set(out, { y: 0 });
            },
          });
          gsap.set(incoming, { y: 0 });
          gsap.fromTo(
            incoming,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.2, delay: 0.25, ease: "none" },
          );
          gsap.fromTo(
            pick("[data-qword]", incoming),
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.012,
              delay: 0.25,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
          gsap.fromTo(
            pick("[data-qmeta]", incoming),
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              delay: 0.5,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
        }
      }
    }

    first.current = false;
    previous.current = active;

    bar.current?.kill();
    gsap.set(bars, { scaleX: 0 });

    if (!reduced) {
      const target = bars[active];
      if (target) {
        bar.current = gsap.fromTo(
          target,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: AUTOPLAY_SECONDS,
            ease: "none",
            paused: true,
            onComplete: () => {
              setActive((current) => (current + 1) % content.items.length);
            },
          },
        );
        bar.current.paused(!inView.current || hold.current);
      }
    }

    return () => {
      bar.current?.kill();
    };
  }, [active]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = content.items.length;
    let next = index;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % total;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + total) % total;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = total - 1;
    else return;

    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section
      id="testimonials"
      ref={root}
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div ref={head} data-test-content className="invisible">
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

        <div
          ref={stage}
          data-test-content
          onPointerEnter={(event) => {
            if (event.pointerType !== "mouse") return;
            hold.current = true;
            syncBar();
          }}
          onPointerLeave={() => {
            hold.current = false;
            syncBar();
          }}
          onFocus={() => {
            hold.current = true;
            syncBar();
          }}
          onBlur={() => {
            hold.current = false;
            syncBar();
          }}
          className="invisible mt-10 grid gap-3 lg:mt-14 lg:grid-cols-12 lg:gap-5"
        >
          <div
            role="tablist"
            aria-label="Choose a client"
            className="grid grid-cols-3 gap-3 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-3 lg:gap-4"
          >
            {content.items.map((item, index) => {
              const isActive = index === active;
              return (
                <div key={item.name} data-tab className="flex">
                  <button
                    ref={(node) => {
                      tabs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`testimonial-tab-${index}`}
                    aria-selected={isActive}
                    aria-controls={`testimonial-panel-${index}`}
                    tabIndex={isActive ? 0 : -1}
                    data-active={isActive}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                    className="relative block h-20 w-full overflow-hidden rounded-[1.25rem] border border-ink/10 bg-paper opacity-50 ring-2 ring-transparent transition-[opacity,box-shadow] duration-500 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent data-[active=true]:opacity-100 data-[active=true]:ring-moss sm:h-24 lg:h-auto lg:min-h-[7.5rem]"
                  >
                    <span className="sr-only">{item.name}</span>
                    <LogoMark
                      name={item.name}
                      src={item.logo}
                      padding="p-4 sm:p-5 lg:p-7"
                    />
                    <span
                      aria-hidden="true"
                      data-bar
                      className="absolute inset-x-0 bottom-0 h-1 origin-left bg-moss [transform:scaleX(0)]"
                    />
                  </button>
                </div>
              );
            })}
          </div>

          <div
            data-card
            className="grid rounded-[1.5rem] border border-ink/10 bg-paper p-6 sm:p-8 lg:col-span-8 lg:p-12"
          >
            {content.items.map((item, index) => {
              const isActive = index === active;
              const impact = item.service === "Impact and SROI";
              return (
                <div
                  key={item.name}
                  data-quote={index}
                  role="tabpanel"
                  id={`testimonial-panel-${index}`}
                  aria-labelledby={`testimonial-tab-${index}`}
                  aria-hidden={!isActive}
                  className={`col-start-1 row-start-1 flex flex-col justify-between gap-8 ${
                    index > 0 ? "invisible" : ""
                  }`}
                >
                  <blockquote className="text-lg font-medium leading-relaxed text-ink sm:text-xl lg:text-2xl lg:leading-[1.45]">
                    {toWords(item.quote, item.highlight).map(
                      ({ word, accent }, wordIndex) => (
                        <Fragment key={`${word}-${wordIndex}`}>
                          <span
                            data-qword
                            className={`inline-block ${
                              accent ? "font-semibold text-moss" : ""
                            }`}
                          >
                            {word}
                          </span>{" "}
                        </Fragment>
                      ),
                    )}
                  </blockquote>

                  <div data-qmeta className="flex items-center gap-4">
                    <span className="relative block h-14 w-24 shrink-0 overflow-hidden rounded-xl border border-ink/10 bg-white sm:h-16 sm:w-28">
                      <LogoMark name={item.name} src={item.logo} padding="p-2.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-xl font-bold leading-tight tracking-tight text-ink lg:text-2xl">
                        {item.name}
                      </p>
                      <span
                        className={`mt-1.5 inline-block whitespace-nowrap rounded-full border px-4 py-1 text-sm font-semibold ${
                          impact
                            ? "border-accent bg-accent text-paper"
                            : "border-moss text-moss"
                        }`}
                      >
                        {item.service}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}