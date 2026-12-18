import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { fetchStories, fetchTestimonials, type Story, type Testimonial } from "@/lib/api";

const regionFilters: { label: string; value: string }[] = [
  { label: "All", value: "" },
  { label: "USA", value: "USA" },
  { label: "UK", value: "UK" },
  { label: "Canada", value: "CANADA" },
  { label: "Gulf", value: "GULF" },
  { label: "Non-IT", value: "NON_IT" },
];

export default function SuccessStoriesPage() {
  useDocumentTitle("Success Stories");
  const [searchParams] = useSearchParams();
  const region = searchParams.get("region") ?? "";
  const type = searchParams.get("type") ?? "";
  const [stories, setStories] = useState<Story[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetchStories({ region: region || undefined, type: type || undefined }),
      fetchTestimonials(),
    ])
      .then(([storyRows, testimonialRows]) => {
        setStories(storyRows);
        setTestimonials(testimonialRows);
      })
      .catch(() => {
        setStories([]);
        setTestimonials([]);
      })
      .finally(() => setLoading(false));
  }, [region, type]);

  return (
    <>
      <PageHero
        eyebrow="Success Stories"
        title="Outcomes across markets and hiring models."
        description="Selected projects, testimonials, and candidate wins from our staffing partnerships."
        crumbs={[{ label: "Home", href: "/" }, { label: "Success Stories" }]}
      />

      <section className="border-b border-line bg-paper py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-3 px-5 lg:px-8">
          {regionFilters.map((filter) => {
            const href = filter.value
              ? `/success-stories?region=${filter.value}`
              : "/success-stories";
            const active = region === filter.value && !type;
            return (
              <Link
                key={filter.label}
                to={href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active ? "bg-navy text-white" : "bg-white text-ink hover:bg-navy hover:text-white"
                }`}
              >
                {filter.label}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading title="Projects & case studies" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {loading ? (
              <p className="text-muted md:col-span-2">Loading stories...</p>
            ) : stories.length > 0 ? (
              stories.map((story) => (
                <article key={story.id} className="rounded-2xl border border-line bg-white p-7">
                  <div className="flex flex-wrap gap-2 text-xs font-semibold tracking-wide text-teal-muted uppercase">
                    <span>{story.region.replace("_", " ")}</span>
                    <span>·</span>
                    <span>{story.type.replaceAll("_", " ")}</span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-bold text-ink">{story.title}</h2>
                  <p className="mt-3 text-sm text-muted">{story.summary}</p>
                  <p className="mt-4 text-sm leading-relaxed text-ink/80">{story.content}</p>
                  {story.clientName || story.industry ? (
                    <p className="mt-4 text-xs text-muted">
                      {[story.clientName, story.industry].filter(Boolean).join(" · ")}
                    </p>
                  ) : null}
                </article>
              ))
            ) : (
              <p className="text-muted md:col-span-2">
                No stories match this filter yet. Browse all stories or contact us for relevant case
                references.
              </p>
            )}
          </div>
        </div>
      </section>

      <section id="testimonials" className="scroll-mt-24 bg-navy py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading light title="Client & candidate testimonials" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <p className="text-sm leading-relaxed text-white/85">“{item.quote}”</p>
                <footer className="mt-5">
                  <div className="font-display font-semibold text-teal">{item.name}</div>
                  <div className="text-xs text-white/60">
                    {item.role}
                    {item.company ? ` · ${item.company}` : ""}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
