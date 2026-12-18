import { Link } from "react-router-dom";

type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="page-hero relative overflow-hidden text-white">
      <div className="pointer-events-none absolute inset-0 page-hero-glow" />
      <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-teal/20" />
      <div className="pointer-events-none absolute -left-10 bottom-0 h-40 w-40 rounded-full border border-blue/30" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        {crumbs ? (
          <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/55">
            {crumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`} className="inline-flex items-center gap-2">
                {index > 0 ? <span>/</span> : null}
                {crumb.href ? (
                  <Link to={crumb.href} className="hover:text-teal">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/80">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        ) : null}
        {eyebrow ? (
          <p className="fade-up text-xs font-semibold tracking-[0.2em] text-teal uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="fade-up-delay mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight md:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="fade-up-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
