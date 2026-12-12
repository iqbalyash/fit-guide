import type { Metadata } from "next";
import { ogSiteName, siteUrl } from "@/lib/site";

const title = "Privacy Policy | XXXXL Sizes (4XL)";
const description =
  "Read the Privacy Policy for XXXXL Sizes (4xlsizes.com). Learn how calculator inputs, browser preferences, cookies, and analytics are handled.";
const canonical = `${siteUrl}/privacy-policy`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: ogSiteName,
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const sections = [
  {
    title: "Information We Do Not Collect",
    paragraphs: [
      "XXXXL Sizes does not ask you to create an account. We do not ask for your name, postal address, phone number, or payment details, and we do not keep a personal profile.",
      "Chest, waist, hip, length, and sleeve numbers you type into the Reverse Size Finder are used in your browser to compare a size. They are not sent to our server, not written to an account, and not saved to a personal profile.",
    ],
  },
  {
    title: "Automatically Collected Information & Log Data",
    paragraphs: [
      "The service that hosts the site may record ordinary request logs: the address of the page, the time of the request, the browser type, and an IP address. Those logs are used to run, secure, and debug the site.",
      "Log data is not joined to the measurements you type into the size finder. We do not use it to build a profile of your body or your shopping history.",
    ],
  },
  {
    title: "Cookies and Local Storage",
    paragraphs: [
      "The inches and centimeters control is a preference for the current visit. It lives in memory in the page. It is not written to a cookie or to local storage, and it returns to inches when you reload.",
      "This site does not run an analytics script and does not set analytics cookies. This site does not load advertising scripts and does not set ad-partner cookies.",
      "If a later version of the site adds analytics or advertising cookies, this policy will be updated first, and non-essential cookies will be used only where the law allows.",
    ],
  },
  {
    title: "Third-Party Outbound Links",
    paragraphs: [
      "Shop and search buttons leave XXXXL Sizes and open a retailer or marketplace. Those sites have their own privacy notices, cookies, and advertising partners. Once you leave, their rules apply.",
      "A shopping link may be an affiliate link. A commission, if one is paid, does not change the chart or the fit result. Email links open your own mail program. We receive a message only if you send one.",
    ],
  },
  {
    title: "Your Privacy Rights (GDPR & CCPA)",
    paragraphs: [
      "If you are in the European Economic Area, the United Kingdom, or a similar region, you may have the right to access, correct, delete, or restrict personal data, and to object to some processing. Where server logs are the only personal data involved, the basis for keeping them is the legitimate interest of operating and securing the site.",
      "If you are a California resident, you may have the right to know, delete, and correct personal information, and to opt out of the sale or sharing of personal information. XXXXL Sizes does not sell personal information and does not share it for cross-context behavioral advertising.",
      "To make a request, email privacy@4xlsizes.com. We will respond within the time the applicable law requires. You may also lodge a complaint with your local data protection authority.",
    ],
  },
  {
    title: "Children's Privacy",
    paragraphs: [
      "XXXXL Sizes is a shopping reference for adult clothing sizes. It is not directed at children under 16, and we do not knowingly collect personal information from children.",
      "If you believe a child has sent personal information to us, email privacy@4xlsizes.com and we will delete it.",
    ],
  },
  {
    title: "Changes to This Policy",
    paragraphs: [
      "We may update this page when the site changes. The date at the top is the date of the current version. A material change will be reflected by updating that date.",
      "The version published at this URL is the one that applies. Check it when you return if you want the latest wording.",
    ],
  },
  {
    title: "Contact Us",
    paragraphs: [
      "Privacy questions and requests go to privacy@4xlsizes.com. Chart corrections and brand requests can still go to hello@4xlsizes.com.",
    ],
  },
] as const;

export default function PrivacyPolicyPage() {
  return (
    <article className="prose prose-invert mx-auto max-w-3xl px-4 py-12 prose-headings:text-slate-50 prose-p:text-slate-400">
      <header className="not-prose grid gap-3">
        <p className="w-fit rounded-full border border-slate-700/80 bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium tracking-wide text-muted">
          Last Updated: December 2026
        </p>
        <h1 className="text-xl font-semibold tracking-tight text-balance text-ink sm:text-2xl">Privacy Policy</h1>
      </header>

      <aside className="not-prose mt-8 rounded-xl border border-indigo-400/30 bg-indigo-500/10 px-4 py-3 text-sm leading-6 text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        Summary: No account required. Measurements entered into our Reverse Size Finder are processed locally in
        your browser and are never saved to a personal profile.
      </aside>

      <ol className="mt-10 list-decimal space-y-8 ps-5">
        {sections.map((section) => (
          <li key={section.title} className="ps-1 marker:font-mono marker:text-xs marker:text-accent">
            <h2 className="mt-0 scroll-mt-24 text-base font-semibold tracking-tight text-ink">{section.title}</h2>
            {section.paragraphs.map((paragraph) =>
              section.title === "Contact Us" ? (
                <p key={paragraph}>
                  Privacy questions and requests go to{" "}
                  <a href="mailto:privacy@4xlsizes.com">privacy@4xlsizes.com</a>. Chart corrections and brand requests
                  can still go to <a href="mailto:hello@4xlsizes.com">hello@4xlsizes.com</a>.
                </p>
              ) : (
                <p key={paragraph}>{paragraph}</p>
              ),
            )}
          </li>
        ))}
      </ol>
    </article>
  );
}
