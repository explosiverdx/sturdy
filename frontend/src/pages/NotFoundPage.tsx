import { Link } from "react-router-dom";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function NotFoundPage() {
  useDocumentTitle("Page not found");

  return (
    <section className="bg-navy px-5 py-28 text-white">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-teal uppercase">404</p>
        <h1 className="mt-4 font-display text-4xl font-bold">This page is not available.</h1>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-teal px-6 py-3 text-sm font-semibold text-navy"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
