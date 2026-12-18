import { leadership } from "@/lib/site";

export function LeadershipCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {leadership.map((person) => (
        <article
          key={person.name}
          className="card-lift brand-underline bg-white px-6 py-8 text-center shadow-[0_12px_40px_rgba(35,38,60,0.1)]"
        >
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-navy font-display text-xl font-bold text-teal">
            {person.name
              .split(" ")
              .map((part) => part[0])
              .join("")}
          </div>
          <h3 className="font-display text-lg font-bold tracking-wide text-ink uppercase">
            {person.name}
          </h3>
          <p className="mt-2 text-sm font-semibold text-teal-muted">{person.title}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{person.bio}</p>
        </article>
      ))}
    </div>
  );
}
