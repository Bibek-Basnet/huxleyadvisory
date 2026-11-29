"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const content = {
  brand: "Huxley Advisory",
  description:
    "Fractional executives who close your leadership gap from inside the room, and impact measurement that proves your outcomes to funders and boards.",
  navHeading: "Navigate",
  links: [
    { label: "Services", href: "/#twoways" },
    { label: "How it works", href: "/#method" },
    { label: "Testimonials", href: "/#testimonials" },
    { label: "Contact", href: "/#contact" },
  ],
  legalHeading: "Legal",
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "/terms-and-conditions" },
    { label: "Refund and Cancellation", href: "/refund-and-cancellation" },
  ],
} as const;

const linkStyle =
  "text-base font-medium text-paper/75 underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-300 hover:text-paper hover:decoration-sage focus-visible:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage lg:text-lg";

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  // Cache Components blocks new Date() during prerender, so the year is read
  // after mount. Prerender and first render both show 2026, so no mismatch.
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.includes("#")) return;

    event.preventDefault();
    const targetId = href.replace("/#", "");

    if (pathname === "/") {
      const element = document.getElementById(targetId);
      if (element) {
        const y = element.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    } else {
      router.push(href);
    }
  };

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto w-full max-w-7xl px-5 pb-8 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-6">
            <Link
              href="/"
              className="font-display text-3xl font-bold tracking-tight text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage lg:text-4xl"
            >
              {content.brand}
            </Link>
            <p className="mt-5 max-w-md text-base font-normal leading-relaxed text-paper/70 lg:text-lg">
              {content.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-6">
            <nav aria-label="Footer">
              <h2 className="text-sm font-semibold text-sage">
                {content.navHeading}
              </h2>
              <ul className="mt-5 flex flex-col gap-3.5">
                {content.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={(event) => handleAnchorClick(event, link.href)}
                      className={linkStyle}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Legal">
              <h2 className="text-sm font-semibold text-sage">
                {content.legalHeading}
              </h2>
              <ul className="mt-5 flex flex-col gap-3.5">
                {content.legal.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={linkStyle}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <p className="mt-16 text-sm font-normal text-paper/60 lg:mt-24">
          © {year} {content.brand}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}