"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

const content = {
  heading: [
    { word: "Trusted", accent: false },
    { word: "by", accent: true },
  ],
  clients: [
    {
      name: "Surfing for Farmers",
      sector: "Not-for-profit",
      service: "Impact and SROI",
      logo: "/logos/SFF.png",
      about: "Surf days that support the mental health of farming communities.",
      work: "SROI analysis, theory of change and impact reporting.",
    },
    {
      name: "T2",
      sector: "Retail",
      service: "Fractional",
      logo: "/logos/T2.png",
      about: "A tea brand and retailer known for its loose-leaf range.",
      work: "Fractional leadership, embedded in the team.",
    },
    {
      name: "Bioderma",
      sector: "Skincare",
      service: "Fractional",
      logo: "/logos/Bioderma.png",
      about: "A dermatological skincare brand from France.",
      work: "Fractional leadership, embedded in the team.",
    },
    {
      name: "NAOS",
      sector: "Skincare",
      service: "Fractional",
      logo: "/logos/Naos.png",
      about: "A French dermo-cosmetic skincare group.",
      work: "Fractional leadership, embedded in the team.",
    },
    {
      name: "Amazonia",
      sector: "Wellness",
      service: "Fractional",
      logo: "/logos/Amazonia.png",
      about: "A natural health and wellness brand.",
      work: "Fractional leadership, embedded in the team.",
    },
    {
      name: "RAW",
      sector: "Wellness",
      service: "Fractional",
      logo: "/logos/Raw.jpeg",
      about: "A wellness brand.",
      work: "Fractional leadership, embedded in the team.",
    },
  ],
} as const;

type Client = (typeof content.clients)[number];

const copies = [0, 1, 2];

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.18 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

type LogoMarkProps = {
  name: string;
  src: string;
  compact?: boolean;
};

function LogoMark({ name, src, compact = false }: LogoMarkProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`absolute inset-0 flex items-center justify-center px-2 text-center font-display font-bold leading-tight text-ink ${
          compact ? "text-xs" : "text-lg"
        }`}
      >
        {name}
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt=""
      fill
      sizes="320px"
      onError={() => setFailed(true)}
      className={`object-contain mix-blend-multiply ${compact ? "p-1.5" : ""}`}
    />
  );
}

type ClientCardProps = {
  client: Client;
  id: string;
  hiddenCopy: boolean;
  onToggle: (id: string, open: boolean) => void;
};

function ClientCard({ client, id, hiddenCopy, onToggle }: ClientCardProps) {
  const card = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 100 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const lastPointer = useRef({ type: "mouse", x: 50, y: 100 });
  const impact = client.service === "Impact and SROI";

  const show = (x: number, y: number) => {
    setOrigin({ x, y });
    setOpen(true);
    onToggle(id, true);
  };

  const hide = useCallback(() => {
    setOpen(false);
    setTilt({ x: 0, y: 0 });
    onToggle(id, false);
  }, [id, onToggle]);

  const toPercent = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    };
  };

  useEffect(() => {
    if (!open) return;

    const onDown = (event: PointerEvent) => {
      if (card.current && !card.current.contains(event.target as Node)) hide();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") hide();
    };

    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, hide]);

  const circle = (radius: number) =>
    `circle(${radius}% at ${origin.x}% ${origin.y}%)`;

  return (
    <motion.div
      animate={{
        y: open && !reduceMotion ? -8 : 0,
        rotateX: reduceMotion ? 0 : tilt.x,
        rotateY: reduceMotion ? 0 : tilt.y,
        transformPerspective: 1000,
      }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <button
        ref={card}
        type="button"
        tabIndex={hiddenCopy ? -1 : 0}
        aria-expanded={open}
        onPointerEnter={(event) => {
          if (event.pointerType !== "mouse") return;
          const point = toPercent(event);
          show(point.x, point.y);
        }}
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse" || !open || reduceMotion) return;
          const point = toPercent(event);
          setTilt({ x: (point.y - 50) * -0.12, y: (point.x - 50) * 0.12 });
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") hide();
        }}
        onPointerDown={(event) => {
          const point = toPercent(event);
          lastPointer.current = {
            type: event.pointerType,
            x: point.x,
            y: point.y,
          };
        }}
        onClick={(event) => {
          const direct = lastPointer.current.type !== "mouse" || event.detail === 0;
          if (!direct) return;
          if (open) hide();
          else show(lastPointer.current.x, lastPointer.current.y);
        }}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) show(50, 100);
        }}
        onBlur={hide}
        className="relative block h-[23rem] w-full overflow-hidden rounded-[1.25rem] border border-ink/10 bg-paper text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:rounded-[1.5rem]"
      >
        <span className="sr-only">
          {client.name}. {client.sector}. {client.service}. {client.about}{" "}
          {client.work}
        </span>

        <span aria-hidden="true" className="absolute inset-0 flex flex-col p-5 lg:p-6">
          <span className="text-base font-semibold text-graphite lg:text-lg">
            {client.sector}
          </span>
          <span className="relative my-5 block flex-1">
            <LogoMark name={client.name} src={client.logo} />
          </span>
          <span
            className={`w-fit rounded-full border px-4 py-1.5 text-sm font-semibold ${
              impact
                ? "border-accent bg-accent text-paper"
                : "border-ink/30 text-ink"
            }`}
          >
            {client.service}
          </span>
        </span>

        <AnimatePresence>
          {open && (
            <motion.span
              key="panel"
              aria-hidden="true"
              initial={{ clipPath: circle(0) }}
              animate={{ clipPath: circle(150) }}
              exit={{ clipPath: circle(0) }}
              transition={{ duration: reduceMotion ? 0 : 0.7, ease }}
              className="absolute inset-0 block bg-accent"
            >
              <motion.span
                variants={list}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                className="flex h-full flex-col p-5 lg:p-6"
              >
                <motion.span
                  variants={item}
                  className="flex items-start justify-between gap-3"
                >
                  <span className="relative block h-14 w-20 overflow-hidden rounded-xl bg-white">
                    <LogoMark name={client.name} src={client.logo} compact />
                  </span>
                  <span className="text-sm font-semibold text-sage">
                    {client.sector}
                  </span>
                </motion.span>

                <motion.span
                  variants={item}
                  className="mt-5 block font-display text-2xl font-bold tracking-tight text-paper"
                >
                  {client.name}
                </motion.span>

                <motion.span variants={item} className="mt-4 block">
                  <span className="block text-sm font-semibold text-sage">
                    What they do
                  </span>
                  <span className="mt-1 block text-base font-semibold leading-snug text-paper/90">
                    {client.about}
                  </span>
                </motion.span>

                <motion.span variants={item} className="mt-4 block">
                  <span className="block text-sm font-semibold text-sage">
                    What we did
                  </span>
                  <span className="mt-1 block text-base font-semibold leading-snug text-paper/90">
                    {client.work}
                  </span>
                </motion.span>

                <motion.span
                  variants={item}
                  className="mt-auto w-fit rounded-full bg-sage px-4 py-1.5 text-sm font-semibold text-ink"
                >
                  {client.service}
                </motion.span>
              </motion.span>
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </motion.div>
  );
}

export default function Clients() {
  const root = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const openIds = useRef(new Set<string>());
  const paused = useRef(false);

  const handleToggle = useCallback((id: string, isOpen: boolean) => {
    if (isOpen) openIds.current.add(id);
    else openIds.current.delete(id);
    paused.current = openIds.current.size > 0;
  }, []);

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
          y: 50,
          opacity: 0,
          duration: 1.1,
          ease: "power4.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: viewport.current, start: "top 90%", once: true },
        });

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

        const tick = () => {
          const still = hovering || paused.current;
          const boost = still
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
        className="invisible relative mt-8 overflow-hidden py-3 motion-reduce:overflow-x-auto lg:mt-12"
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
              className={`flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4 motion-reduce:px-5 sm:motion-reduce:px-8 ${
                copy > 0 ? "motion-reduce:hidden" : ""
              }`}
            >
              {content.clients.map((client) => (
                <li
                  key={`${copy}-${client.name}`}
                  className="w-[16.5rem] shrink-0 sm:w-[18rem] lg:w-[19.5rem]"
                >
                  <ClientCard
                    client={client}
                    id={`${copy}-${client.name}`}
                    hiddenCopy={copy > 0}
                    onToggle={handleToggle}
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