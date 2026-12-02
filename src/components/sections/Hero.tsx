"use client";

import { useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";

const content = {
  headline: [
    { text: "A clear plan, a senior leader", accent: false },
    { text: "or both.", accent: true },
  ],
  body: "Know where your business is heading, and have someone senior to get it there. A practical strategic plan gives your team clear priorities. An experienced part-time leader gets things moving, without the cost of a full-time hire. Take one, or combine them. No off-the-shelf frameworks: advice from someone who has run the roles, not a template.",
  ctas: [
    { label: "How it works", href: "/#method", variant: "solid" },
    { label: "Have a chat", href: "/#contact", variant: "outline" },
  ],
} as const;

const EASE_OUT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/* ---------- Social logos (inline SVG, no extra packages) ---------- */

const svgBase = {
  viewBox: "0 0 24 24",
  "aria-hidden": true,
  focusable: false,
  className: "size-7", // Increased from size-6
} as const;

function GmailIcon() {
  return (
    <svg {...svgBase} fill="currentColor">
      <path d="M2.5 5.5v13h4V10l5.5 4.2L17.5 10v8.5h4v-13l-.8-.6L12 11 3.3 4.9z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg {...svgBase} fill="currentColor">
      <rect x="3.6" y="9" width="3.4" height="11" />
      <circle cx="5.3" cy="5.4" r="2" />
      <path d="M10 9h3.2v1.6c.6-1 1.8-1.9 3.6-1.9 3.1 0 3.9 2 3.9 4.8V20h-3.3v-5.7c0-1.4-.3-2.5-1.8-2.5s-2.1 1.1-2.1 2.6V20H10z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      {...svgBase}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg {...svgBase} fill="currentColor">
      <path d="M13.5 21.5v-8.3h2.8l.45-3.3H13.5V7.8c0-.95.3-1.6 1.65-1.6h1.75V3.25c-.3-.04-1.35-.13-2.55-.13-2.5 0-4.2 1.5-4.2 4.3V9.9H7.3v3.3h2.85v8.3z" />
    </svg>
  );
}

type Social = {
  name: string;
  label: string;
  href: string;
  brand: string;
  icon: ReactNode;
};

// TODO: replace the three profile URLs with the client's real accounts.
const socials: Social[] = [
  {
    name: "Email",
    label: "Email Huxley Advisory",
    href: "mailto:dom@huxleyadvisory.co.nz",
    brand: "#EA4335",
    icon: <GmailIcon />,
  },
  {
    name: "LinkedIn",
    label: "Huxley Advisory on LinkedIn",
    href: "https://www.linkedin.com/company/huxley-advisory",
    brand: "#0A66C2",
    icon: <LinkedInIcon />,
  },
  {
    name: "Instagram",
    label: "Huxley Advisory on Instagram",
    href: "https://www.instagram.com/huxleyadvisory",
    brand: "#E1306C",
    icon: <InstagramIcon />,
  },
  {
    name: "Facebook",
    label: "Huxley Advisory on Facebook",
    href: "https://www.facebook.com/huxleyadvisory",
    brand: "#1877F2",
    icon: <FacebookIcon />,
  },
];

function SocialLink({
  social,
  tooltip = false,
}: {
  social: Social;
  tooltip?: boolean;
}) {
  const external = !social.href.startsWith("mailto:");

  return (
    <li data-social>
      <a
        href={social.href}
        data-magnetic
        data-strength="0.3"
        aria-label={social.label}
        style={{ "--brand": social.brand } as CSSProperties}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        // Increased size from size-11 to size-12
        className={`group relative flex size-12 items-center justify-center rounded-full text-ink transition-[color,background-color,scale] duration-300 hover:scale-110 hover:bg-[var(--brand)] hover:text-white focus-visible:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
      >
        {social.icon}
        {tooltip ? (
          <span
            aria-hidden
            className={`pointer-events-none absolute right-full mr-3 translate-x-2 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-paper opacity-0 transition-[opacity,translate] duration-300 ${EASE_OUT} group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100`}
          >
            {social.name}
          </span>
        ) : null}
      </a>
    </li>
  );
}

/* ---------- CTA ---------- */

type CtaProps = {
  label: string;
  href: string;
  variant: "solid" | "outline";
  onAnchor: (event: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
};

function Cta({ label, href, variant, onAnchor }: CtaProps) {
  // Both variants carry the same 2px border so heights match exactly.
  const styles =
    variant === "solid"
      ? "border-ink bg-ink text-paper"
      : "border-ink text-ink hover:text-paper";
  const sweep = variant === "solid" ? "bg-moss" : "bg-ink";

  return (
    // Outer wrapper takes the entrance animation, the link takes the magnetic pull.
    <div data-hero-fade className="w-full sm:w-auto">
      <Link
        href={href}
        data-magnetic
        data-strength="0.2"
        onClick={(event) => onAnchor(event, href)}
        className={`group relative isolate flex h-14 w-full items-center justify-center overflow-hidden rounded-full border-2 px-9 text-sm font-semibold transition-[color,box-shadow,scale] duration-500 hover:shadow-[0_14px_30px_-14px_rgba(11,11,12,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent active:scale-[0.97] sm:w-auto sm:text-base ${styles}`}
      >
        <span
          aria-hidden
          className={`absolute inset-0 -z-10 origin-bottom scale-y-0 transition-transform duration-500 ${EASE_OUT} group-hover:scale-y-100 ${sweep}`}
        />
        {/* Text roll: label slides up, a copy slides in from below */}
        <span className="relative block overflow-hidden leading-[1.4]">
          <span
            className={`block transition-transform duration-500 ${EASE_OUT} group-hover:-translate-y-full`}
          >
            {label}
          </span>
          <span
            aria-hidden
            className={`absolute inset-0 block translate-y-full transition-transform duration-500 ${EASE_OUT} group-hover:translate-y-0`}
          >
            {label}
          </span>
        </span>
      </Link>
    </div>
  );
}

/* ---------- Hero ---------- */

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const target = document.getElementById(href.replace("/#", ""));
    if (!target) return; // section not on the page, let the link behave normally
    event.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-hero-content]", { visibility: "visible" });

        /* Entrance */
        const intro = gsap.timeline({ defaults: { ease: "power4.out" } });

        intro
          .from("[data-hero-word]", { yPercent: 115, duration: 1.1, stagger: 0.06 }, 0.1)
          .from("[data-hero-fade]", { y: 22, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.6)
          .fromTo(
            "[data-rail-line]",
            { scaleY: 0 },
            { scaleY: 1, duration: 1.1, ease: "power3.inOut" },
            0.8,
          )
          .from(
            "[data-social]",
            { scale: 0, opacity: 0, duration: 0.7, stagger: 0.08, ease: "back.out(2)" },
            1.0,
          );

        const cleanups: Array<() => void> = [];

        /* Cursor spotlight: soft glow + dot grid revealed around the mouse */
        const section = root.current;
        if (section) {
          const pos = { x: 0, y: 0 };
          const apply = () => {
            section.style.setProperty("--mx", `${pos.x}px`);
            section.style.setProperty("--my", `${pos.y}px`);
          };
          const mx = gsap.quickTo(pos, "x", { duration: 0.7, ease: "power3.out", onUpdate: apply });
          const my = gsap.quickTo(pos, "y", { duration: 0.7, ease: "power3.out", onUpdate: apply });

          const enter = (event: PointerEvent) => {
            if (event.pointerType !== "mouse") return;
            const rect = section.getBoundingClientRect();
            pos.x = event.clientX - rect.left;
            pos.y = event.clientY - rect.top;
            apply();
            gsap.to("[data-spot]", { opacity: 1, duration: 0.8, ease: "power2.out", overwrite: true });
          };
          const move = (event: PointerEvent) => {
            if (event.pointerType !== "mouse") return;
            const rect = section.getBoundingClientRect();
            mx(event.clientX - rect.left);
            my(event.clientY - rect.top);
          };
          const leave = () => {
            gsap.to("[data-spot]", { opacity: 0, duration: 0.8, ease: "power2.out", overwrite: true });
          };

          section.addEventListener("pointerenter", enter);
          section.addEventListener("pointermove", move);
          section.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            section.removeEventListener("pointerenter", enter);
            section.removeEventListener("pointermove", move);
            section.removeEventListener("pointerleave", leave);
          });
        }

        /* Magnetic pull on buttons, mouse only */
        root.current
          ?.querySelectorAll<HTMLElement>("[data-magnetic]")
          .forEach((el) => {
            const zone = el.parentElement;
            if (!zone) return;

            const strength = Number(el.dataset.strength ?? 0.3);
            const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
            const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });

            const move = (event: PointerEvent) => {
              if (event.pointerType !== "mouse") return;
              const rect = zone.getBoundingClientRect();
              xTo((event.clientX - (rect.left + rect.width / 2)) * strength);
              yTo((event.clientY - (rect.top + rect.height / 2)) * strength);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };

            zone.addEventListener("pointermove", move);
            zone.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              zone.removeEventListener("pointermove", move);
              zone.removeEventListener("pointerleave", leave);
            });
          });

        return () => cleanups.forEach((fn) => fn());
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-hero-content]", { visibility: "visible" });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const dotMask =
    "radial-gradient(280px circle at var(--mx) var(--my), #000 0%, transparent 100%)";

  return (
    <section
      ref={root}
      style={{ "--mx": "50%", "--my": "50%" } as CSSProperties}
      className="relative flex min-h-svh items-center bg-paper-alt pb-12 pt-28 sm:pb-16 sm:pt-32"
    >
      {/* Cursor spotlight layers (hidden until the mouse enters) */}
      <div
        aria-hidden
        data-spot
        className="pointer-events-none absolute inset-0 z-0 opacity-0"
        style={{
          backgroundImage:
            "radial-gradient(520px circle at var(--mx) var(--my), rgba(169,196,178,0.35), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        data-spot
        className="pointer-events-none absolute inset-0 z-0 opacity-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(11,11,12,0.28) 1.2px, transparent 1.4px)",
          backgroundSize: "22px 22px",
          maskImage: dotMask,
          WebkitMaskImage: dotMask,
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Social rail, right side, desktop only */}
        <div
          data-hero-content
          className="invisible absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 sm:right-8 lg:right-12 lg:flex"
        >
          <span
            aria-hidden
            data-rail-line
            className="block h-24 w-px origin-bottom bg-ink/25"
          />
          {/* Increased gap from gap-1 to gap-3 */}
          <ul className="flex flex-col items-center gap-3">
            {socials.map((social) => (
              <SocialLink key={social.label} social={social} tooltip />
            ))}
          </ul>
          <span
            aria-hidden
            data-rail-line
            className="block h-24 w-px origin-top bg-ink/25"
          />
        </div>

        <div data-hero-content className="invisible">
          <h1 className="font-display text-[2rem] font-bold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[clamp(1.9rem,min(4.7vw,8svh),4.25rem)]">
            {content.headline.map((part) => {
              const line = part.text.split(" ").map((word, index, all) => (
                <span key={`${word}-${index}`}>
                  <span className="inline-block overflow-hidden pb-[0.12em] align-top">
                    <span
                      data-hero-word
                      className={`inline-block ${part.accent ? "text-moss" : ""}`}
                    >
                      {word}
                    </span>
                  </span>
                  {index < all.length - 1 ? " " : null}
                </span>
              ));

              return (
                <span key={part.text} className="block sm:whitespace-nowrap">
                  {line}
                </span>
              );
            })}
          </h1>

          <p
            data-hero-fade
            className="mt-6 max-w-[44rem] text-base font-medium leading-relaxed text-graphite sm:mt-7 sm:text-lg lg:text-xl"
          >
            {content.body}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            {content.ctas.map((cta) => (
              <Cta
                key={cta.label}
                label={cta.label}
                href={cta.href}
                variant={cta.variant}
                onAnchor={handleAnchorClick}
              />
            ))}
          </div>

          {/* Social row, shown below desktop where there is no room for the rail */}
          {/* Increased gap from gap-1 to gap-2 and adjusted -ml */}
          <ul className="-ml-3 mt-6 flex items-center gap-2 lg:hidden">
            {socials.map((social) => (
              <SocialLink key={social.label} social={social} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}