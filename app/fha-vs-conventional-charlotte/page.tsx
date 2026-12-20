import Link from "next/link";
import { AuthorBox } from "@/components/seo/AuthorBox";

export const metadata = {
  title: "FHA vs Conventional Loans in Charlotte | Jacob Shope",
  description:
    "Compare FHA and conventional mortgage options with Jacob Shope, a Charlotte mortgage broker serving Charlotte and Lake Norman.",
  alternates: { canonical: "/fha-vs-conventional-charlotte" },
  authors: [{ name: "Jacob Shope", url: "/about" }],
};

export default function Page() {
  return (
    <div className="bg-offwhite">
      <main className="mx-auto max-w-4xl px-4 py-16 md:px-6 md:py-24 lg:px-8">
        <p className="font-semibold text-gold">Mortgage guidance from Jacob Shope</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy md:text-5xl">FHA vs Conventional Loans in Charlotte</h1>
        <p className="mt-6 text-lg leading-relaxed text-charcoal">
          FHA and conventional loans can both be strong options for Charlotte homebuyers, but the better fit depends on the borrower, property, credit profile, cash available, and long-term plan.
        </p>
        <section className="mt-12 space-y-5 text-charcoal">
          <h2 className="text-2xl font-bold text-navy">The difference that matters</h2>
          <p>FHA financing is insured by the Federal Housing Administration and can be useful when a buyer needs more flexibility around credit or qualifying. Conventional financing follows guidelines used by Fannie Mae, Freddie Mac, or private investors and may offer different mortgage insurance and property options.</p>
          <p>I do not start with a label. I compare the full payment, cash needed, mortgage insurance, property type, and the buyer&apos;s longer-term goals before recommending a direction.</p>
        </section>
        <section className="mt-12 rounded-2xl bg-white p-7 shadow-sm ring-1 ring-navy/5">
          <h2 className="text-2xl font-bold text-navy">Questions I compare for Charlotte buyers</h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-charcoal">
            <li>How much cash do you want to bring to closing?</li>
            <li>How do the monthly payments compare?</li>
            <li>How does mortgage insurance work in each option?</li>
            <li>Does the property type affect which program fits best?</li>
            <li>How long do you expect to keep the home?</li>
          </ul>
        </section>
        <section className="mt-12 rounded-2xl border border-navy/10 bg-white p-7">
          <h2 className="text-2xl font-bold text-navy">Comparing the same $400,000 home</h2>
          <p className="mt-4 leading-relaxed text-charcoal">Assume a one-unit primary residence in the Charlotte area, a $400,000 purchase price and an appraisal that supports the price. With FHA financing at 3.5% down, the down payment is $14,000 and the base loan is $386,000. HUD generally charges an upfront mortgage insurance premium of 1.75% of the base loan, or $6,755 in this example. If that premium is financed in full, the starting loan balance is $392,755.</p>
          <p className="mt-4 leading-relaxed text-charcoal">A conventional purchase with 5% down would require $20,000 down and have a $380,000 starting loan before any other adjustments. Borrower-paid private mortgage insurance is commonly required at that down payment, and its cost depends on the actual loan and borrower profile. These figures exclude closing costs, prepaids and any assistance. They are examples, not rate quotes or approvals.</p>
          <h3 className="mt-6 text-lg font-bold text-navy">Mortgage insurance over time</h3>
          <p className="mt-3 leading-relaxed text-charcoal">For standard current FHA purchase loans with an original loan-to-value ratio above 90%, annual mortgage insurance generally continues for the loan term, up to 30 years. At 90% or less, it generally continues for 11 years or the loan term if shorter. Paying the balance down early does not by itself cancel FHA annual mortgage insurance.</p>
          <p className="mt-4 leading-relaxed text-charcoal">For conventional loans covered by federal PMI cancellation rules, a borrower can generally request cancellation at 80% of the original property value, subject to conditions such as payment history and property value. Automatic termination generally occurs when the scheduled balance reaches 78% of the original value if payments are current. Different rules can apply to other insurance arrangements and loan types.</p>
          <p className="mt-4 leading-relaxed text-charcoal">Compare the actual Loan Estimates, including cash to close, principal and interest, monthly mortgage insurance and the five-year cost. Property taxes, homeowners insurance and any HOA dues also matter for the Charlotte-area property. Do not assume that a lower interest rate alone means a lower total cost.</p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
            <a href="https://answers.hud.gov/FHA/s/article/What-is-the-FHA-Mortgage-Insurance-Premium-structure-for-forward-mortgage-loans" target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">HUD: FHA insurance premiums</a>
            <a href="https://answers.hud.gov/FHA/s/article/How-long-is-MIP-collected-for-case-numbers-assigned-on-or-after-June-3-2013" target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">HUD: FHA insurance duration</a>
            <a href="https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/" target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">CFPB: PMI cancellation</a>
            <Link href="/private-mortgage-insurance-charlotte" className="text-gold hover:underline">Mortgage insurance guide</Link>
          </div>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-navy">Planning a purchase in 2027?</h2>
          <p className="mt-4 leading-relaxed text-charcoal">FHA and conventional loan limits have separate effective-date rules. FHA credit score model options also change for case numbers assigned starting January 1, 2027. Check the applicable county, loan program and lender implementation before assuming a year-end preapproval will carry over unchanged.</p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
            <Link href="/charlotte-mortgage-loan-limits-2026" className="text-gold hover:underline">Charlotte loan limits for 2026 and 2027</Link>
            <Link href="/mortgage-credit-score-charlotte" className="text-gold hover:underline">Mortgage credit requirements and 2027 changes</Link>
            <Link href="/mortgage-preapproval-charlotte" className="text-gold hover:underline">Mortgage preapproval</Link>
            <Link href="/mortgage-closing-costs-charlotte" className="text-gold hover:underline">Closing costs</Link>
          </div>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-navy">Related mortgage guides</h2>
          <div className="mt-5 flex flex-wrap gap-4">
            <Link href="/loan-programs/fha" className="text-gold hover:underline">FHA Loans</Link>
            <Link href="/loan-programs/conventional" className="text-gold hover:underline">Conventional Loans</Link>
            <Link href="/mortgage-credit-score-charlotte" className="text-gold hover:underline">Mortgage Credit Scores</Link>
            <Link href="/mortgage-dti-charlotte" className="text-gold hover:underline">Debt-to-Income</Link>
          </div>
        </section>
        <section className="mt-12 rounded-2xl bg-navy p-8 text-white">
          <h2 className="text-2xl font-bold">Want the two options side by side?</h2>
          <p className="mt-3 text-white/85">Send me your scenario and I can help you compare FHA and conventional financing based on the actual numbers.</p>
          <Link href="/contact" className="mt-6 inline-flex rounded-lg bg-gold px-5 py-3 font-semibold text-white">Ask Jacob</Link>
        </section>
        <div className="mt-10"><AuthorBox /></div>
      </main>
    </div>
  );
}
