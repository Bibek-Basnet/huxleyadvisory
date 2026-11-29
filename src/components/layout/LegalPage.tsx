import type { ReactNode } from "react";

type LegalPageProps = {
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
};

export function LegalPage({ title, updated, intro, children }: LegalPageProps) {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-32 md:pt-40">
        <p className="text-sm text-stone">Last updated: {updated}</p>
        <h1 className="mt-3 text-4xl font-semibold md:text-5xl">{title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-graphite">{intro}</p>
        <div className="mt-12 space-y-12">{children}</div>
      </div>
    </div>
  );
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="text-2xl font-semibold">{heading}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-graphite [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
        {children}
      </div>
    </section>
  );
}