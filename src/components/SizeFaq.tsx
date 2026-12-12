import { homepageFaqs } from "@/lib/homepage-faq";

export function SizeFaq() {
  return (
    <section aria-labelledby="size-faq-heading" className="grid gap-3">
      <h2 id="size-faq-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-balance text-ink">
        Frequently Asked Questions About XXXXL (4XL) Size
      </h2>
      <div className="divide-y divide-line overflow-hidden rounded-xl border border-slate-200/80 bg-white/95 shadow-[0_8px_30px_rgb(15,23,42,0.04)] ring-1 ring-inset ring-white">
        {homepageFaqs.map((entry) => (
          <details key={entry.question} className="group glide min-h-11 px-4 py-3">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
              <span>{entry.question}</span>
              <span
                aria-hidden="true"
                className="mt-0.5 text-base leading-none text-muted transition-transform duration-300 ease-glide group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{entry.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
