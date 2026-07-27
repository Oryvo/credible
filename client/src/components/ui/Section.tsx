import { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, eyebrow, title, description, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`mx-auto flex w-full max-w-7xl flex-col px-6 py-20 md:px-8 lg:px-12 ${className}`.trim()}>
      {(eyebrow || title || description) && (
        <div className="mb-12 max-w-3xl">
          {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-brand-100">{eyebrow}</p>}
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
          {description && <p className="mt-4 text-lg text-slate-300">{description}</p>}
        </div>
      )}
      {children}
    </section>
  );
}
