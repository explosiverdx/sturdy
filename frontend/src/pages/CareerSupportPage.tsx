import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { SectionHeading } from "@/components/SectionHeading";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { fetchJobs, type Job } from "@/lib/api";
import { careerSupportItems } from "@/lib/site";

const supportBlocks = [
  {
    id: "resume",
    title: "Resume & LinkedIn Optimisation",
    body: "Professional profile improvement so your experience is clear, searchable, and aligned to target roles.",
  },
  {
    id: "interview",
    title: "Interview Preparation",
    body: "Mock interviews and guidance to help you communicate impact with confidence.",
  },
  {
    id: "marketing",
    title: "Consultant Profile Marketing",
    body: "Compliant bench and profile marketing to relevant openings and vendor networks.",
  },
  {
    id: "applications",
    title: "Job Application Support",
    body: "Application and recruiter submission support with structured follow-up.",
  },
  {
    id: "guidance",
    title: "Career Guidance",
    body: "Practical advice for role targeting, market fit, and next-step planning.",
  },
];

export default function CareerSupportPage() {
  useDocumentTitle("Career Support");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs()
      .then(setJobs)
      .catch(() => setJobs([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Career Support"
        title="Your skills deserve the right opportunity."
        description="Candidate-focused support from profile readiness through interview prep and placement coordination."
        crumbs={[{ label: "Home", href: "/" }, { label: "Career Support" }]}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-3 lg:px-8">
          {[
            "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
          ].map((src) => (
            <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Photo src={src} alt="Career support" />
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            title="How we support consultants and candidates"
            description="A practical pathway from profile readiness to interview and follow-up."
          />
          <ul className="mt-10 grid gap-3 md:grid-cols-2">
            {careerSupportItems.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-line bg-paper px-5 py-4 text-sm text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {supportBlocks.map((block) => (
            <article
              key={block.id}
              id={block.id}
              className="scroll-mt-28 rounded-2xl bg-white p-7 shadow-[0_10px_30px_rgba(35,38,60,0.06)]"
            >
              <h2 className="font-display text-xl font-bold text-ink">{block.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{block.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="opportunities" className="scroll-mt-24 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Explore Career Opportunities"
            title="Featured openings"
            description="Active roles from our database. Enquire to be considered or request profile marketing support."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {loading ? (
              <p className="text-muted md:col-span-2">Loading opportunities...</p>
            ) : jobs.length > 0 ? (
              jobs.map((job) => (
                <article key={job.id} className="rounded-2xl border border-line p-6">
                  <h3 className="font-display text-xl font-bold text-ink">{job.title}</h3>
                  <p className="mt-2 text-sm text-teal-muted">
                    {job.location} · {job.employment}
                  </p>
                  <p className="mt-3 text-sm text-muted">{job.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-navy"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))
            ) : (
              <p className="text-muted md:col-span-2">
                Opportunities are updated regularly. Send a candidate enquiry and our team will
                match you to relevant openings.
              </p>
            )}
          </div>
          <div className="mt-10">
            <Link
              to="/contact?type=candidate"
              className="inline-flex rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-blue"
            >
              Submit a candidate enquiry
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <h2 className="font-display text-2xl font-bold md:text-3xl">Eligibility & authorisation</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/75 md:text-base">
            We support candidates with CPT, OPT, STEM OPT, H-1B, H-4 EAD, Green Card, and US
            citizen status. Work authorisation and employer requirements are assessed on an
            individual basis.
          </p>
        </div>
      </section>
    </>
  );
}
