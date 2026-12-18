import { BarChart3, BookOpen, Lightbulb } from "lucide-react";
import { whyChoose } from "@/lib/site";

const icons = [BarChart3, BookOpen, Lightbulb];

export function WhyChoose() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {whyChoose.map((item, index) => {
        const Icon = icons[index] ?? Lightbulb;
        const featured = index === 1;
        return (
          <article
            key={item.title}
            className={`px-6 py-8 text-center ${
              featured ? "brand-underline bg-white shadow-[0_16px_40px_rgba(35,38,60,0.1)]" : ""
            }`}
          >
            <Icon className="mx-auto h-10 w-10 text-blue" strokeWidth={1.5} />
            <h3 className="mt-5 font-display text-xl font-bold tracking-wide text-ink uppercase">
              {item.title}
            </h3>
            <p className="mt-3 text-sm font-semibold text-teal-muted">{item.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">{item.body}</p>
          </article>
        );
      })}
    </div>
  );
}
