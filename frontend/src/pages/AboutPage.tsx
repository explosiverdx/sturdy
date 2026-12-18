import { Link } from "react-router-dom";
import { LeadershipCards } from "@/components/LeadershipCards";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { values } from "@/lib/site";

export default function AboutPage() {
  useDocumentTitle("About Us");

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Who we are and how we work."
        description="Ethical IT staffing, compliance-driven operations, and long-term partnerships across the US and UK."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section id="who-we-are" className="scroll-mt-24 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Who We Are"
            title="A staffing partner built around quality delivery."
            description="Sturdy Alliance Consultant is a trusted IT staffing and consulting firm specializing in contract staffing (C2C & W2), permanent hiring, and bench marketing services across the United States and the United Kingdom."
          />
          <div className="mt-8 max-w-3xl space-y-5 text-muted">
            <p>
              We connect highly skilled IT consultants with forward-thinking organizations and
              support both enterprise hiring programs and consultants seeking new opportunities.
            </p>
            <p>
              Our teams combine talent acquisition expertise, workforce planning, and compliant
              staffing operations to deliver fast placements, quality submissions, and measurable
              hiring success.
            </p>
          </div>
        </div>
      </section>

      <section id="vision-mission" className="scroll-mt-24 bg-paper py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-2 lg:px-8">
          <article className="rounded-3xl bg-navy p-8 text-white md:p-10">
            <p className="text-xs font-semibold tracking-[0.2em] text-teal uppercase">Vision</p>
            <h2 className="mt-3 font-display text-3xl font-bold">
              Become the most trusted global staffing partner for ethical, high-quality IT hiring.
            </h2>
            <p className="mt-5 text-white/75">
              We aim to set the standard for compliant C2C/W2/FTE recruitment and bench marketing
              that creates lasting value for clients, vendors, and consultants.
            </p>
          </article>
          <article className="rounded-3xl bg-white p-8 shadow-[0_16px_40px_rgba(35,38,60,0.08)] md:p-10">
            <p className="text-xs font-semibold tracking-[0.2em] text-teal-muted uppercase">
              Mission
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink">
              Deliver reliable recruitment solutions that align talent with business demand.
            </h2>
            <p className="mt-5 text-muted">
              Through expert acquisition strategies, compliance-driven operations, and strategic
              workforce planning, we help organizations hire faster — and help consultants move
              into the right opportunities.
            </p>
          </article>
        </div>
      </section>

      <section id="leadership" className="scroll-mt-24 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Leadership Team"
            title="Operators focused on growth and delivery."
          />
          <div className="mt-12">
            <LeadershipCards />
          </div>
        </div>
      </section>

      <section id="values" className="scroll-mt-24 bg-paper py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Our Values" title="Principles that guide every placement." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article key={value.title} className="rounded-2xl bg-white p-6">
                <div className="h-1 w-10 bg-blue" />
                <h3 className="mt-5 font-display text-xl font-bold text-ink">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{value.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-12">
            <Link
              to="/about/industries"
              className="inline-flex rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-blue"
            >
              Explore industries we serve
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
