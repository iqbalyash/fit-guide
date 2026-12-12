import Link from "next/link";
import { homepageFaqs } from "@/lib/homepage-faq";

const inlineLink =
  "font-medium text-ink underline decoration-slate-600 underline-offset-2 hover:decoration-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function SizeFaq() {
  return (
    <section aria-labelledby="size-faq-heading" className="grid gap-3">
      <h2 id="size-faq-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-balance text-ink">
        Frequently Asked Questions About XXXXL Size
      </h2>
      <div className="divide-y divide-line overflow-hidden rounded-xl border border-slate-800/90 bg-[#111827]/90 shadow-[0_12px_36px_rgba(2,6,23,0.45)] ring-1 ring-inset ring-white/[0.06]">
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
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
              {entry.question.startsWith("Where can I buy") ? <TrueToSizeAnswer /> : entry.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

function TrueToSizeAnswer() {
  return (
    <>
      For true-to-size XXXXL clothing, look at <Link href="/brands/dxl" className={inlineLink}>DXL</Link>,{" "}
      <Link href="/brands/kingsize" className={inlineLink}>KingSize</Link>,{" "}
      <Link href="/brands/polo-ralph-lauren" className={inlineLink}>Polo Ralph Lauren</Link> Big & Tall (4XB/4XT),{" "}
      <Link href="/brands/carhartt" className={inlineLink}>Carhartt</Link>,{" "}
      <Link href="/brands/lane-bryant" className={inlineLink}>Lane Bryant</Link>,{" "}
      <Link href="/brands/torrid" className={inlineLink}>Torrid</Link>, and Target Goodfellow/Ava & Viv, alongside{" "}
      <Link href="/brands/nike" className={inlineLink}>Nike</Link> and{" "}
      <Link href="/brands/asos" className={inlineLink}>ASOS</Link>.
    </>
  );
}
