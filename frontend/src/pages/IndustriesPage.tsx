import { PageHero } from "@/components/PageHero";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { industries } from "@/lib/site";

export default function IndustriesPage() {
  useDocumentTitle("Industries We Serve");

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Industries we serve"
        description="Cross-industry staffing depth with specialized focus where technology and skilled talent drive outcomes."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Industries" },
        ]}
      />
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {industries.map((industry, index) => (
            <article
              key={industry.slug}
              id={industry.slug}
              className="scroll-mt-28 rounded-2xl border border-line bg-white p-7"
            >
              <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold text-ink">{industry.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{industry.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
