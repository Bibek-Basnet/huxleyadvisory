"use client";

import { Fragment, useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

const content = {
  heading: [
    { word: "Worked", accent: false },
    { word: "with", accent: true },
  ],
  clients: [
    { name: "Disney", logo: "/logos/disney.png", hasBorder: true },
    { name: "Surfing for Farmers", logo: "/logos/SFF.png", hasBorder: false },
    { name: "T2", logo: "/logos/T2.png", hasBorder: false },
    { name: "Bioderma", logo: "/logos/Bioderma.png", hasBorder: true },
    { name: "NAOS", logo: "/logos/Naos.png", hasBorder: true },
    { name: "Amazonia", logo: "/logos/Amazonia.png", hasBorder: false },
    { name: "RAW", logo: "/logos/Raw.jpeg", hasBorder: false },
  ],
} as const;

const copies = [0, 1, 2];

type LogoProps = {
  name: string;
  src: string;
  decorative: boolean;
  hasBorder: boolean;
};

function Logo({ name, src, decorative, hasBorder }: LogoProps) {
  const [failed, setFailed] = useState(false);

  // If an image is missing, show the name instead of a broken icon.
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
      alt={decorative ? "" : name}
      fill
      sizes="160px"
      onError={() => setFailed(true)}
      // If it has a border, add padding inside the box. Otherwise, just object-contain.
      className={`object-contain transition-all duration-500 ${
        hasBorder ? "p-3 mix-blend-normal sm:p-4" : "mix-blend-multiply"
      }`}
    />
  );
}

export default function Clients() {
  const root = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-trust-content]", { visibility: "visible" });

        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: head.current, start: "top 88%", once: true },
          })
          .from("[data-trust-word]", { yPercent: 115, duration: 1.1, stagger: 0.08 });

        gsap.from(viewport.current, {
          y: 40,
          opacity: 0,
          duration: 1.1,
          ease: "power4.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: viewport.current, start: "top 90%", once: true },
        });

        /* Endless drift. Three identical copies, so shifting by one third loops cleanly. */
        const marquee = gsap.to(track.current, {
          xPercent: -100 / 3,
          duration: 40,
          ease: "none",
          repeat: -1,
        });

        let hovering = false;

        const trigger = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            if (self.isActive) marquee.play();
            else marquee.pause();
          },
        });

        /* Eases to a stop on hover, and speeds up a little while the page is scrolling */
        const tick = () => {
          const boost = hovering
            ? 0
            : 1 + Math.min(Math.abs(trigger.getVelocity()) / 400, 4);
          marquee.timeScale(marquee.timeScale() + (boost - marquee.timeScale()) * 0.08);
        };

        gsap.ticker.add(tick);

        const el = viewport.current;
        const onEnter = (event: PointerEvent) => {
          if (event.pointerType === "mouse") hovering = true;
        };
        const onLeave = () => {
          hovering = false;
        };

        el?.addEventListener("pointerenter", onEnter);
        el?.addEventListener("pointerleave", onLeave);

        return () => {
          gsap.ticker.remove(tick);
          el?.removeEventListener("pointerenter", onEnter);
          el?.removeEventListener("pointerleave", onLeave);
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-trust-content]", { visibility: "visible" });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-white py-16 sm:py-20 lg:py-24">
      <div ref={head} className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <h2
          data-trust-content
          className="invisible font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.035em] text-ink"
        >
          {content.heading.map((part, index) => (
            <Fragment key={part.word}>
              <span className="inline-block overflow-hidden pb-[0.1em] align-top">
                <span
                  data-trust-word
                  className={`inline-block ${part.accent ? "text-moss" : ""}`}
                >
                  {part.word}
                </span>
              </span>
              {index < content.heading.length - 1 ? " " : null}
            </Fragment>
          ))}
        </h2>
      </div>

      <div
        ref={viewport}
        data-trust-content
        className="invisible relative mt-8 overflow-hidden py-4 motion-reduce:overflow-x-auto lg:mt-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-linear-to-r from-white to-transparent sm:w-24 motion-reduce:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-linear-to-l from-white to-transparent sm:w-24 motion-reduce:hidden"
        />

        <div ref={track} className="flex w-max motion-reduce:w-auto">
          {copies.map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy > 0 ? true : undefined}
              // Removed excess gap padding since there are no boxes on most
              className={`flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12 lg:gap-16 lg:pr-16 motion-reduce:px-5 sm:motion-reduce:px-8 ${
                copy > 0 ? "motion-reduce:hidden" : ""
              }`}
            >
              {content.clients.map((client) => (
                <li
                  key={`${copy}-${client.name}`}
                  // 1:1 aspect ratio. Conditional border only on specific logos.
                  className={`relative aspect-square w-24 shrink-0 sm:w-28 lg:w-36 ${
                    client.hasBorder
                      ? "rounded-2xl border border-ink/10 bg-white shadow-sm"
                      : ""
                  }`}
                >
                  <Logo
                    name={client.name}
                    src={client.logo}
                    decorative={copy > 0}
                    hasBorder={client.hasBorder}
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}