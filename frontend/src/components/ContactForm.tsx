import { FormEvent, useMemo, useState } from "react";
import { submitInquiry } from "@/lib/api";

export function ContactForm({ defaultType = "GENERAL" }: { defaultType?: string }) {
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);

  const typeValue = useMemo(() => {
    if (defaultType === "vendor") return "VENDOR_PARTNERSHIP";
    if (defaultType === "candidate") return "CANDIDATE";
    if (defaultType === "client") return "CLIENT";
    return "GENERAL";
  }, [defaultType]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setResult(null);
    try {
      const response = await submitInquiry({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        phone: String(data.get("phone") ?? ""),
        company: String(data.get("company") ?? ""),
        type: String(data.get("type") ?? "GENERAL"),
        message: String(data.get("message") ?? ""),
      });
      setResult(response);
      if (response.ok) form.reset();
    } catch {
      setResult({
        ok: false,
        message: "We could not save your enquiry right now. Please email info@sturdyalliance.com.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-2xl bg-white p-6 shadow-[0_16px_40px_rgba(35,38,60,0.1)] md:p-8"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-2 block font-medium text-ink">Full name</span>
          <input
            required
            name="name"
            className="w-full rounded-xl border border-line bg-paper px-4 py-3 outline-none ring-teal focus:ring-2"
            placeholder="Your name"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-2 block font-medium text-ink">Email</span>
          <input
            required
            type="email"
            name="email"
            className="w-full rounded-xl border border-line bg-paper px-4 py-3 outline-none ring-teal focus:ring-2"
            placeholder="you@company.com"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-2 block font-medium text-ink">Phone</span>
          <input
            name="phone"
            className="w-full rounded-xl border border-line bg-paper px-4 py-3 outline-none ring-teal focus:ring-2"
            placeholder="+1 ..."
          />
        </label>
        <label className="block text-sm">
          <span className="mb-2 block font-medium text-ink">Company</span>
          <input
            name="company"
            className="w-full rounded-xl border border-line bg-paper px-4 py-3 outline-none ring-teal focus:ring-2"
            placeholder="Organization (optional)"
          />
        </label>
      </div>

      <label className="block text-sm">
        <span className="mb-2 block font-medium text-ink">Enquiry type</span>
        <select
          name="type"
          defaultValue={typeValue}
          key={typeValue}
          className="w-full rounded-xl border border-line bg-paper px-4 py-3 outline-none ring-teal focus:ring-2"
        >
          <option value="VENDOR_PARTNERSHIP">US Staffing Vendor Partnership</option>
          <option value="CANDIDATE">Candidate Enquiry</option>
          <option value="CLIENT">Client Hiring Request</option>
          <option value="GENERAL">General Enquiry</option>
        </select>
      </label>

      <label className="block text-sm">
        <span className="mb-2 block font-medium text-ink">Message</span>
        <textarea
          required
          name="message"
          rows={5}
          className="w-full rounded-xl border border-line bg-paper px-4 py-3 outline-none ring-teal focus:ring-2"
          placeholder="Tell us how we can help..."
        />
      </label>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue disabled:opacity-60"
      >
        {pending ? "Sending..." : "Submit enquiry"}
      </button>

      {result?.message ? (
        <p className={`text-sm ${result.ok ? "text-teal-muted" : "text-blue"}`}>{result.message}</p>
      ) : null}
    </form>
  );
}
