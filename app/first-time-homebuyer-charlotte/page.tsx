import Link from "next/link";
import { AuthorBox } from "@/components/seo/AuthorBox";

const origin = "https://jacobshopemortgage.com";
const pageUrl = `${origin}/first-time-homebuyer-charlotte`;
const HUD_BUYING_URL = "https://www.hud.gov/helping-americans/buying-a-home";
const HUD_FHA_URL = "https://www.hud.gov/buying/loans";
const NCHFA_URL = "https://www.nchfa.com/home-buyers";
const DREAMKEY_URL = "https://dreamkeypartners.org/house-charlotte";
const NCREC_DUE_DILIGENCE_URL = "https://bulletins.ncrec.gov/due-diligence-questions-and-answers/";
const NCREC_FEE_URL = "https://bulletins.ncrec.gov/but-the-seller-breached-when-should-due-diligence-fees-be-refunded/";
const NCREC_FINANCING_URL = "https://bulletins.ncrec.gov/i-couldnt-get-a-loan-and-im-not-getting-my-earnest-money-back/";
const CHARLOTTE_HOMEOWNERSHIP_URL =
  "https://www.charlottenc.gov/Streets-and-Neighborhoods/Housing/Resources-for-Homeowners-Renters/Homeownership";

export const metadata = {
  title: "First-Time Homebuyer Charlotte NC | Jacob Shope Mortgage",
  description:
    "First-time homebuyer mortgage guidance in Charlotte and Lake Norman from Jacob Shope, Mortgage Loan Officer with Mpire Financial, NMLS# 2090979.",
  alternates: { canonical: "/first-time-homebuyer-charlotte" },
  authors: [{ name: "Jacob Shope", url: "/about" }],
};

const STEPS = [
  ["1. Start with the monthly payment", "Before focusing on a purchase price, understand the full housing payment and how it fits your budget."],
  ["2. Get fully pre-approved", "A complete pre-approval gives you and your Realtor a clearer picture of price range, cash needed, and loan options."],
  ["3. Compare loan structures", "Conventional, FHA, VA, USDA, and other options can create different payments, cash requirements, and tradeoffs."],
  ["4. Make the offer with financing in mind", "The property type, appraisal, seller concessions, closing timeline, and loan structure all matter once you find a home."],
] as const;

const FAQS = [
  [
    "How much house can I afford?",
    "Start with the payment you are comfortable with, then work backward into a price range using taxes, insurance, mortgage insurance when applicable, and the loan structure.",
  ],
  [
    "Which loan is best?",
    "There is no single best loan for every first-time buyer. The right comparison depends on credit, income, assets, property type, goals, and how long you expect to keep the financing.",
  ],
  [
    "When should I get pre-approved?",
    "Before you seriously shop. That gives you time to solve issues and helps your Realtor know what range and financing structure you can confidently use.",
  ],
  [
    "Do I need perfect credit?",
    "No. Different programs have different qualification standards, and the full file matters more than any one number.",
  ],
] as const;

export default function FirstTimeHomebuyerCharlottePage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: "First-Time Homebuyer Guide for Charlotte, NC",
        description:
          "A practical first-time homebuyer mortgage guide covering payment planning, pre-approval, loan comparisons, and offer strategy in Charlotte and Lake Norman.",
        author: { "@id": `${origin}/#jacob-shope` },
        publisher: { "@id": `${origin}/#mpire-financial` },
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        dateModified: "2026-12-26",
        citation: [HUD_BUYING_URL, HUD_FHA_URL, NCHFA_URL, CHARLOTTE_HOMEOWNERSHIP_URL, DREAMKEY_URL, NCREC_DUE_DILIGENCE_URL, NCREC_FEE_URL, NCREC_FINANCING_URL],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "First-Time Homebuyer Guide for Charlotte, NC",
        author: { "@id": `${origin}/#jacob-shope` },
        isPartOf: { "@id": `${origin}/#website` },
        about: [
          { "@type": "Thing", name: "First-time homebuyer financing" },
          { "@type": "Place", name: "Charlotte, North Carolina" },
          { "@type": "Place", name: "Lake Norman, North Carolina" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: origin },
          { "@type": "ListItem", position: 2, name: "Mortgage Guides", item: `${origin}/mortgage-guides` },
          { "@type": "ListItem", position: 3, name: "First-Time Homebuyer Charlotte", item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: FAQS.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <div className="bg-offwhite">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="mx-auto max-w-5xl px-4 py-16 md:px-6 md:py-24 lg:px-8">
        <p className="font-semibold text-gold">Charlotte first-time buyer guidance</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy md:text-5xl">First-Time Homebuyer Guide for Charlotte, NC</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-charcoal">
          Buying your first home is less confusing when you know what happens next. I help first-time buyers across Charlotte and Lake Norman understand the payment, financing choices, pre-approval, offer strategy, appraisal, and closing process before those decisions feel urgent.
        </p>
        <p className="mt-4 max-w-3xl text-charcoal">
          I&apos;m Jacob Shope, a Charlotte mortgage broker and Mortgage Loan Officer with Mpire Financial, NMLS# 2090979. My job is to give you a clear plan and explain the tradeoffs in plain language.
        </p>

        <section className="mt-12">
          <h2 className="text-3xl font-bold tracking-tight text-navy">The first four steps I walk buyers through</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {STEPS.map(([title, body]) => (
              <div key={title} className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-navy/5">
                <h3 className="text-xl font-bold text-navy">{title}</h3>
                <p className="mt-3 leading-relaxed text-charcoal">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-navy/10 bg-white p-8">
          <h2 className="text-2xl font-bold text-navy">North Carolina due diligence and earnest money: plan for cash before closing</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-charcoal">
            In Charlotte and Lake Norman, buyers using the commonly used North Carolina residential purchase contract may negotiate both a due diligence fee and an earnest money deposit. The due diligence fee is generally paid directly to the seller near contract acceptance and is normally credited to the buyer at closing. If the buyer terminates, it is generally not refundable unless the contract or an applicable exception provides otherwise. Earnest money is typically held in escrow; whether it is refundable depends on the contract and when and why the transaction ends.
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-charcoal">
            For example, suppose you agree to a $3,000 due diligence fee and $2,000 earnest money deposit on a $400,000 home. You would need $5,000 for those agreed payments before closing. If your total down payment and closing expenses are $20,000 before applying the deposits, and both payments are documented and credited at settlement, the remaining amount would be $15,000 before any other adjustments. Inspection expenses and other costs paid separately may require additional cash. These are illustrative figures, not required deposits or a loan quote.
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-charcoal">
            A pre-approval is not a guarantee of final loan approval or a refund of your deposits. Before committing funds, discuss the financing and appraisal timeline with your mortgage professional, and review the due diligence deadline, deposit terms and any contingencies with your real estate agent or North Carolina closing attorney. Keep records of your payments so the lender and settlement agent can verify them.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <a href={NCREC_DUE_DILIGENCE_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">NC Real Estate Commission: due diligence questions</a>
            <a href={NCREC_FEE_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">NCREC: due diligence fee refunds</a>
            <a href={NCREC_FINANCING_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">NCREC: financing and earnest money</a>
            <Link href="/mortgage-preapproval-charlotte" className="text-gold hover:underline">Mortgage pre-approval</Link>
            <Link href="/mortgage-closing-costs-charlotte" className="text-gold hover:underline">Charlotte closing costs</Link>
          </div>
        </section>

        <section className="mt-14 rounded-2xl bg-white p-8 ring-1 ring-navy/5">
          <h2 className="text-2xl font-bold text-navy">Questions first-time buyers ask me most</h2>
          <div className="mt-5 space-y-4 text-charcoal">
            {FAQS.map(([question, answer]) => (
              <p key={question}>
                <strong>{question}</strong> {answer}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-gold/30 bg-white p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">Charlotte-specific resource</p>
          <h2 className="mt-2 text-2xl font-bold text-navy">House Charlotte down payment assistance</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-charcoal">
            The City of Charlotte and its program administrator, DreamKey Partners, describe House Charlotte as deferred, potentially forgivable assistance for eligible first-time buyers. The maximum assistance is $80,000 for qualifying households in the applicable tier, including matching funds when eligible. The published purchase-price limit is $365,000 for new or existing homes within Charlotte city limits. Funding, education, income, occupancy and other program requirements apply.
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-charcoal">
            The amount available depends on the buyer&apos;s program tier, household eligibility, the property, available program funding, and the current rules. Because those details can change, I verify the City&apos;s current program page before quoting assistance in a buyer scenario.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <a href={CHARLOTTE_HOMEOWNERSHIP_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">City of Charlotte: House Charlotte</a>
            <a href={DREAMKEY_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">DreamKey Partners: eligibility and application process</a>
            <Link href="/down-payment-assistance-charlotte" className="text-gold hover:underline">Charlotte Down Payment Assistance Guide</Link>
            <Link href="/mortgage-preapproval-charlotte" className="text-gold hover:underline">Start with Mortgage Pre-Approval</Link>
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-navy/10 bg-white p-8">
          <h2 className="text-2xl font-bold text-navy">Buying outside Charlotte city limits?</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-charcoal">
            A Charlotte mailing address does not necessarily mean a property is within city limits. Verify the address with the House Charlotte program before relying on city assistance. If you are shopping in Huntersville, Cornelius, Davidson or Mooresville, compare statewide options instead of assuming the city program applies.
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-charcoal">
            The North Carolina Housing Finance Agency offers the NC Home Advantage Mortgage with assistance of up to 3% of the loan amount for qualified first-time and repeat buyers. A separate NC 1st Home Advantage Down Payment option offers $15,000 for eligible first-time buyers and military veterans. These programs are available through participating lenders; eligibility and repayment or forgiveness terms differ from House Charlotte. Ask a participating lender to verify the current requirements and whether any assistance can be combined before writing an offer.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <a href={NCHFA_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">NCHFA: statewide homebuyer programs</a>
            <Link href="/service-areas/lake-norman" className="text-gold hover:underline">Lake Norman mortgage guidance</Link>
            <Link href="/down-payment-assistance-charlotte" className="text-gold hover:underline">Compare city and state assistance</Link>
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-navy/10 bg-white p-8">
          <h2 className="text-2xl font-bold text-navy">Ask about a seller credit before writing an offer</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-charcoal">
            When a Charlotte or Lake Norman seller is open to negotiating, the best offer is not always the one with the lowest purchase price. A seller credit may help pay allowable closing costs or fund an eligible rate buydown, depending on your loan program and the actual transaction expenses.
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-charcoal">
            A temporary buydown can lower the amount you pay during an initial period before the payment returns to the full note rate. Paying permanent discount points can reduce the rate for the life of the loan, but the upfront cost should be compared with the expected savings. With a Fannie Mae temporary buydown, you still qualify using the full note-rate payment.
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-charcoal">
            I help you and your Realtor compare the purchase price, seller credit, monthly payment, cash to close, and loan rules before deciding what to request in an offer.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <Link href="/seller-concessions-north-carolina" className="text-gold hover:underline">Seller Credits and Rate Buydowns</Link>
            <Link href="/mortgage-closing-costs-charlotte" className="text-gold hover:underline">Charlotte Closing Costs</Link>
            <Link href="/mortgage-preapproval-charlotte" className="text-gold hover:underline">Mortgage Pre-Approval</Link>
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-navy/10 bg-white p-8">
          <h2 className="text-2xl font-bold text-navy">Build the financing plan before you shop</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal">
            First-time buyers usually have several questions at the same time. These guides go deeper on the parts of qualification and cash planning that most often shape the buying range.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
            <Link href="/mortgage-preapproval-charlotte" className="rounded-full border border-navy/20 px-4 py-2 text-navy hover:border-gold hover:text-gold">Mortgage Pre-Approval</Link>
            <Link href="/mortgage-credit-score-charlotte" className="rounded-full border border-navy/20 px-4 py-2 text-navy hover:border-gold hover:text-gold">Mortgage Credit</Link>
            <Link href="/mortgage-dti-charlotte" className="rounded-full border border-navy/20 px-4 py-2 text-navy hover:border-gold hover:text-gold">Debt-to-Income</Link>
            <Link href="/mortgage-closing-costs-charlotte" className="rounded-full border border-navy/20 px-4 py-2 text-navy hover:border-gold hover:text-gold">Closing Costs</Link>
            <Link href="/mortgage-appraisal-charlotte" className="rounded-full border border-navy/20 px-4 py-2 text-navy hover:border-gold hover:text-gold">Mortgage Appraisal</Link>
            <Link href="/down-payment-assistance-charlotte" className="rounded-full border border-navy/20 px-4 py-2 text-navy hover:border-gold hover:text-gold">Down Payment Assistance</Link>
            <Link href="/seller-concessions-north-carolina" className="rounded-full border border-navy/20 px-4 py-2 text-navy hover:border-gold hover:text-gold">Seller Concessions</Link>
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-charcoal/10 bg-offwhite p-8">
          <h2 className="text-2xl font-bold text-navy">Official homebuyer resources</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal">
            I use primary sources where they help buyers verify program information. HUD publishes a step-by-step homebuying resource and FHA loan information, the North Carolina Housing Finance Agency publishes information about state-supported homebuyer assistance programs, and the City of Charlotte maintains local homeownership and HouseCharlotte program information.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <a href={HUD_BUYING_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">HUD: Buying a Home</a>
            <a href={HUD_FHA_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">HUD: FHA Loan Information</a>
            <a href={NCHFA_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">NC Housing Finance Agency</a>
            <a href={CHARLOTTE_HOMEOWNERSHIP_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">City of Charlotte: Homeownership &amp; HouseCharlotte</a>
          </div>
        </section>

        <div className="mt-14">
          <AuthorBox />
        </div>

        <section className="mt-14 flex flex-wrap gap-4">
          <Link href="/calculators/affordability" className="rounded-lg bg-navy px-5 py-3 font-semibold text-white hover:bg-slate">Use the Affordability Calculator</Link>
          <Link href="/contact" className="rounded-lg bg-gold px-5 py-3 font-semibold text-white hover:bg-gold/90">Build My Buying Plan</Link>
          <Link href="/mortgage-guides" className="rounded-lg border border-navy/20 px-5 py-3 font-semibold text-navy hover:border-gold hover:text-gold">More Mortgage Guides</Link>
        </section>
      </section>
    </div>
  );
}
