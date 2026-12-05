import type { ReactNode } from "react";

// Wspólny układ stron prawnych (regulamin, polityka prywatności).
export default function LegalPage({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="bg-white">
      <div className="bg-cream px-6 py-12 md:px-16 lg:px-[120px]">
        <div className="mx-auto max-w-3xl">
          <a href="/" className="text-sm text-accent-deep hover:underline">
            ← Dom Wszędzie
          </a>
          <h1 className="mt-6 font-serif text-3xl font-medium italic text-ink md:text-4xl">
            {title}
          </h1>
          {subtitle && <div className="mt-3 text-sm text-muted">{subtitle}</div>}
        </div>
      </div>
      <article className="legal mx-auto max-w-3xl px-6 py-12 text-base leading-relaxed text-ink-soft md:px-0">
        {children}
      </article>
    </main>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 font-serif text-xl font-medium text-ink">{title}</h2>
      {children}
    </section>
  );
}

export function Ol({ children }: { children: ReactNode }) {
  return <ol className="flex list-decimal flex-col gap-3 pl-6">{children}</ol>;
}

export function Ul({ children }: { children: ReactNode }) {
  return <ul className="mt-2 flex list-disc flex-col gap-1 pl-6">{children}</ul>;
}
