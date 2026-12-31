import Link from "next/link";
import { AuthorBox } from "@/components/seo/AuthorBox";

const origin = "https://jacobshopemortgage.com";
const pageUrl = `${origin}/private-mortgage-insurance-charlotte`;
const pmiSource = "https://www.consumerfinance.gov/ask-cfpb/what-is-private-mortgage-insurance-en-122/";
const cancellationSource = "https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/";
const estimateSource = "https://www.consumerfinance.gov/owning-a-home/loan-estimate/";

export const metadata = {
  title: "Private Mortgage Insurance (PMI) in Charlotte | Jacob Shope",
  description:
    "Understand how private mortgage insurance works, when it may apply, and how Charlotte buyers can compare mortgage options with Jacob Shope.",
  alternates: { canonical: "/private-mortgage-insurance-charlotte" },
  authors: [{ name: "Jacob Shope", url: "/about" }],
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${pageUrl}#article`,
  headline: "Private Mortgage Insurance (PMI) in Charlotte",
  mainEntityOfPage: pageUrl,
  author: { "@id": `${origin}/#jacob-shope` },
  publisher: { "@id": `${origin}/#mpire-financial` },
  dateModified: "2026-12-31",
  citation: [pmiSource, cancellationSource, estimateSource],
};

export default function Page() {
  return (
    <div className="bg-offwhite">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main className="mx-auto max-w-4xl px-4 py-16 md:px-6 md:py-24 lg:px-8">
        <p className="font-semibold text-gold">Mortgage education from Jacob Shope</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy md:text-5xl">Private Mortgage Insurance (PMI) in Charlotte</h1>
        <p className="mt-6 text-lg leading-relaxed text-charcoal">
          PMI is one of the most misunderstood parts of conventional mortgage financing. It can add to the monthly payment, but it can also allow buyers to purchase without waiting until they have a 20% down payment.
        </p>
        <section className="mt-12 space-y-5 text-charcoal">
          <h2 className="text-2xl font-bold text-navy">What PMI is</h2>
          <p>Private mortgage insurance generally protects the lender when a conventional borrower makes a smaller down payment. The cost can vary based on several factors, including the loan structure and borrower profile.</p>
          <p>The right question is not simply whether PMI exists. It is whether the total payment and cash-to-close make sense compared with another loan option or a larger down payment.</p>
        </section>
        <section className="mt-12 space-y-5 text-charcoal">
          <h2 className="text-2xl font-bold text-navy">What does PMI cost on a $400,000 home?</h2>
          <p>Suppose you buy a Charlotte-area home for $400,000 with 5% down ($20,000). The starting loan balance is $380,000. If your quoted annual PMI premium were 0.50% of that balance, the initial monthly cost would be about $158. With 20% down ($80,000), the starting balance would be $320,000 and borrower-paid PMI would typically not be required on a conventional purchase, assuming the appraisal supports the price.</p>
          <p>The 0.50% assumption is hypothetical, not a premium quote or a guaranteed rate. Actual PMI depends on the insurer, credit profile, loan-to-value ratio and other loan characteristics. Compare the additional $60,000 of down payment with the effect on both principal and interest and mortgage insurance, and consider the savings you would retain for repairs, reserves and other expenses.</p>
          <p>Look at the projected payments and cash-to-close sections of your Loan Estimate. Some loans have monthly premiums, upfront premiums or lender-paid insurance with different pricing. Compare the total costs over the time you expect to keep the loan rather than just looking for the smallest PMI line.</p>
          <div className="flex flex-wrap gap-4 text-sm font-medium">
            <a href={pmiSource} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">CFPB: understanding PMI</a>
            <a href={estimateSource} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">CFPB: Loan Estimate explainer</a>
            <Link href="/calculators/payment" className="text-gold hover:underline">Mortgage payment calculator</Link>
          </div>
        </section>
        <section className="mt-12 space-y-5 text-charcoal">
          <h2 className="text-2xl font-bold text-navy">When can you remove PMI?</h2>
          <p>For many conventional mortgages on single-family primary residences covered by the federal Homeowners Protection Act, the CFPB explains three important milestones:</p>
          <ul className="list-disc space-y-3 pl-5">
            <li><strong>80% of original value:</strong> You can generally request cancellation in writing when the balance is scheduled to reach this level, or earlier if extra principal payments get you there. You must satisfy payment-history, lien and property-value requirements.</li>
            <li><strong>78% of original value:</strong> PMI generally ends automatically when the amortization schedule reaches this threshold, provided your payments are current.</li>
            <li><strong>Midpoint of the loan term:</strong> PMI generally must end after the midpoint of the amortization schedule if payments are current, even if the scheduled balance is still above the 78% threshold.</li>
          </ul>
          <p>For a purchase, original value usually means the lower of the purchase price and original appraisal. If both were $400,000, the 80% balance would be $320,000 and the 78% scheduled balance would be $312,000. A later increase in market value does not automatically change those federal thresholds. Your servicer may have separate investor rules for cancellation based on a new valuation.</p>
          <p>Ask your servicer for its written cancellation criteria before paying for an appraisal. FHA mortgage insurance, lender-paid PMI, investment properties and certain other loans have different rules. Do not assume that a new online estimate of your home value is enough to remove insurance.</p>
          <a href={cancellationSource} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gold hover:underline">CFPB: PMI cancellation and termination requirements</a>
        </section>
        <section className="mt-12 rounded-2xl bg-white p-7 shadow-sm ring-1 ring-navy/5">
          <h2 className="text-2xl font-bold text-navy">Questions buyers should compare</h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-charcoal">
            <li>How much does PMI add to the monthly payment?</li>
            <li>How much cash would a larger down payment require?</li>
            <li>Would FHA or another program create a better overall payment?</li>
            <li>How long do you expect to keep the home?</li>
            <li>What are the rules for eventually removing mortgage insurance?</li>
          </ul>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-navy">Related mortgage guides</h2>
          <div className="mt-5 flex flex-wrap gap-4">
            <Link href="/mortgage-preapproval-charlotte" className="text-gold hover:underline">Mortgage Pre-Approval</Link>
            <Link href="/mortgage-credit-score-charlotte" className="text-gold hover:underline">Mortgage Credit Guide</Link>
            <Link href="/fha-vs-conventional-charlotte" className="text-gold hover:underline">FHA vs Conventional</Link>
            <Link href="/first-time-homebuyer-charlotte" className="text-gold hover:underline">First-Time Homebuyer Guide</Link>
            <Link href="/how-much-house-can-i-afford-charlotte" className="text-gold hover:underline">How Much House Can I Afford?</Link>
          </div>
        </section>
        <section className="mt-12 rounded-2xl bg-navy p-8 text-white">
          <h2 className="text-2xl font-bold">Want to compare payments with and without PMI?</h2>
          <p className="mt-3 text-white/85">Send me the purchase price and down payment you are considering and I can help you compare the structure.</p>
          <Link href="/contact" className="mt-6 inline-flex rounded-lg bg-gold px-5 py-3 font-semibold text-white">Ask Jacob</Link>
        </section>
        <AuthorBox />
      </main>
    </div>
  );
}
