import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import { LeadershipCards } from "@/components/LeadershipCards";
import { Photo } from "@/components/Photo";
import { SectionHeading } from "@/components/SectionHeading";
import { WhyChoose } from "@/components/WhyChoose";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { itServices, siteConfig } from "@/lib/site";

export default function HomePage() {
  useDocumentTitle("");

  return (
    <>
      <section className="hero-grid relative min-h-[88vh] overflow-hidden text-white">
        <div className="pointer-events-none absolute inset-0 hero-orbs" />
        <div className="pointer-events-none absolute right-[8%] top-[18%] hidden h-72 w-72 rounded-full border border-teal/25 lg:block" />
        <div className="pointer-events-none absolute right-[14%] top-[28%] hidden h-48 w-48 rounded-full border border-white/10 lg:block" />
        <div className="relative mx-auto grid min-h-[88vh] max-w-7xl items-end gap-10 px-5 pb-24 pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
          <div className="max-w-3xl">
            <p className="fade-up text-xs font-semibold tracking-[0.22em] text-teal uppercase">
              Sturdy Alliance Consultant
            </p>
            <h1 className="fade-up-delay mt-4 font-display text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              Your Global Staffing Partner.
            </h1>
            <p className="fade-up-delay-2 mt-4 font-display text-2xl font-semibold text-teal md:text-3xl">
              USA First. Global Reach.
            </p>
            <p className="fade-up-delay-2 mt-4 text-lg italic text-white/80">
              “{siteConfig.motto}”
            </p>
            <p className="fade-up-delay-2 mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
              Connecting businesses with exceptional IT and non-IT talent across the USA, UK,
              Canada and Gulf markets.
            </p>
            <div className="fade-up-delay-2 mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-navy transition hover:bg-teal-bright"
              >
                Partner with us
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-teal hover:text-teal"
              >
                Explore services
              </Link>
            </div>
          </div>
          <div className="fade-up-delay-2 mx-auto w-full max-w-sm overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <img
              src="/logo.png"
              alt="Sturdy Alliance Consultant"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
        <a
          href="#overview"
          aria-label="Scroll to overview"
          className="float-soft absolute bottom-8 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-white text-navy shadow-lg"
        >
          <ArrowDown className="h-5 w-5" />
        </a>
      </section>

      <section id="overview" className="scroll-mt-24 section-pattern py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <SectionHeading
              eyebrow="Company Overview"
              title="Trusted IT staffing built for long-term partnerships."
              description="Sturdy Alliance Consultant is a trusted IT staffing and consulting firm specializing in contract staffing (C2C & W2), permanent hiring, and bench marketing services across the United States and the United Kingdom."
            />
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted">
              <p>
                At Sturdy Alliance, we build strong, long-term partnerships by connecting highly
                skilled IT consultants with forward-thinking organizations. Our mission is to
                deliver reliable IT recruitment solutions that align top technology talent with
                evolving business demands.
              </p>
              <p>
                We combine expert talent acquisition strategies, compliance-driven staffing
                operations, and strategic workforce planning to ensure fast placements, quality
                submissions, and measurable hiring success. Whether supporting enterprise clients,
                growing startups, or bench consultants seeking new opportunities, we provide
                scalable and results-focused IT staffing solutions.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-teal-muted"
              >
                About Sturdy Alliance <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services/international/united-states"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-teal-muted"
              >
                USA staffing services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="relative min-h-[360px] overflow-hidden rounded-3xl">
            <Photo
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80"
              alt="Sturdy Alliance team collaboration"
            />
          </div>
        </div>
      </section>

      <section id="why-choose" className="scroll-mt-24 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Why Choose Sturdy Alliance?"
            title="Analytics. Strategy. Measurable results."
            description="A focused staffing model designed for faster placements, stronger submissions, and durable client partnerships."
          />
          <div className="mt-14">
            <WhyChoose />
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="USA Staffing"
              title="Our USA staffing services"
              description="Core C2C, W2, full-time, and bench marketing capabilities for US hiring programs."
            />
            <Link
              to="/services/it-staffing"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-teal-muted"
            >
              View all IT services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {itServices.slice(0, 4).map((service) => (
              <Link
                key={service.slug}
                to={`/services/it-staffing#${service.slug}`}
                className="card-lift group block"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <Photo
                    src={service.image}
                    alt={service.title}
                    className="transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-ink">{service.title}</h3>
                <p className="mt-1 text-sm text-muted">{service.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            light
            align="center"
            eyebrow="Leadership"
            title="People behind the partnership."
            description="Experienced operators focused on ethical staffing, compliant delivery, and measurable growth."
          />
          <div className="mt-14">
            <LeadershipCards />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <SectionHeading
              eyebrow="Let's talk"
              title="Ready to hire, partner, or find your next role?"
              description={`Call ${siteConfig.phoneDisplay} or write to ${siteConfig.email}. Based in Cambridge, Massachusetts, serving clients and consultants globally.`}
            />
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact?type=vendor"
              className="rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-blue"
            >
              Vendor partnerships
            </Link>
            <Link
              to="/contact?type=candidate"
              className="rounded-full border border-navy/20 px-6 py-3 text-sm font-semibold text-navy hover:border-teal hover:text-teal-muted"
            >
              Candidate enquiries
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
