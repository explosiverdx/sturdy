import { Link } from "react-router-dom";
import { Photo } from "@/components/Photo";

type Service = {
  slug: string;
  title: string;
  summary: string;
  image: string;
};

export function ServiceGrid({
  services,
  baseHref,
}: {
  services: readonly Service[];
  baseHref: string;
}) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {services.map((service) => (
        <Link
          key={service.slug}
          to={`${baseHref}#${service.slug}`}
          id={service.slug}
          className="card-lift group block scroll-mt-28"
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
  );
}
