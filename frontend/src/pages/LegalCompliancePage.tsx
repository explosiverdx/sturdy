import { PageHero } from "@/components/PageHero";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { complianceServices } from "@/lib/site";

export default function LegalCompliancePage() {
  useDocumentTitle("Legal & Compliance");

  return (
    <>
      <PageHero
        eyebrow="Legal & Compliance"
        title="Compliant staffing you can stand behind."
        description="Process discipline across documentation, eligibility, verification, and confidential handling of client and candidate data."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Our Services", href: "/services" },
          { label: "Legal & Compliance" },
        ]}
      />
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 lg:px-8">
          {complianceServices.map((item) => (
            <article key={item.title} className="rounded-2xl border border-line bg-white p-7">
              <div className="h-1 w-10 bg-blue" />
              <h2 className="mt-5 font-display text-xl font-bold text-ink">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.summary}</p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-7xl px-5 lg:px-8">
          <div className="rounded-3xl bg-paper p-8">
            <h3 className="font-display text-xl font-bold text-ink">Eligibility note</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
              We support candidates across CPT, OPT, STEM OPT, H-1B, H-4 EAD, Green Card holders,
              and US citizens. Work authorisation and employer requirements are assessed on an
              individual basis.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
