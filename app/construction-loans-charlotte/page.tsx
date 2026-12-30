import Link from "next/link";
import { AuthorBox } from "@/components/seo/AuthorBox";

const origin = "https://jacobshopemortgage.com";
const pageUrl = `${origin}/construction-loans-charlotte`;
const FANNIE_CTP_URL = "https://singlefamily.fanniemae.com/learning-center/originating-and-underwriting/faqs-construction-permanent-financing";
const FANNIE_SINGLE_CLOSE_URL = "https://selling-guide.fanniemae.com/sel/b5-3.1-02/conversion-construction-permanent-financing-single-closing-transactions";
const MECK_DEMOLITION_URL = "https://code.mecknc.gov/permitting/Demolition";
const VA_PURCHASE_URL = "https://www.va.gov/housing-assistance/home-loans/loan-types/purchase-loan/";
const VA_HANDBOOK_URL = "https://www.knowva.ebenefits.va.gov/system/templates/selfservice/va_ssnew/help/customer/locale/en-US/portal/554400000001018/content/554400000314675/VA-Pamphlet-VAP26-7-Chapter-07-Loans-Requiring-Special-Underwriting-Guaranty-and-Other-Considerations";
const NC_CONTRACTOR_LOOKUP_URL = "https://www.nclbgc.org/";
const MECK_PERMIT_URL = "https://code.mecknc.gov/permitting";
const IREDELL_PERMIT_URL = "https://www.iredellcountync.gov/232/Development-Services";

export const metadata = {
  title: "Construction Loans Charlotte NC | Jacob Shope Mortgage",
  description:
    "Construction and one-time-close mortgage guidance in Charlotte and Lake Norman from Jacob Shope, Mortgage Loan Officer with Mpire Financial, NMLS# 2090979.",
  alternates: { canonical: "/construction-loans-charlotte" },
  authors: [{ name: "Jacob Shope", url: "/about" }],
};

const FAQS = [
  [
    "What makes a construction loan different from a standard mortgage?",
    "Construction financing adds project-level review. In addition to the borrower, the lender may need to review the builder, plans, specifications, budget, appraisal, draw process, and completion timeline.",
  ],
  [
    "What is a one-time-close construction loan?",
    "A one-time-close structure combines construction financing and permanent financing into one closing. Program details vary by lender and loan type, so the full project and borrower profile still need to be reviewed.",
  ],
  [
    "Can land or existing land equity be part of the financing?",
    "Sometimes. The treatment of owned land, a land purchase, and existing equity depends on the loan program, project structure, appraisal, and lender requirements.",
  ],
  [
    "What should I have ready for construction loan pre-approval?",
    "Start with the land address and ownership details, preliminary house plans and specifications, a line-item budget, builder information, expected timeline, and your income and asset documents. Lenders may request more as the project develops.",
  ],
  [
    "Can eligible veterans use VA financing to build a home?",
    "VA guidance confirms that eligible borrowers may use VA-backed purchase financing to build a new home, and the VA Lenders Handbook permits both one-time and two-time construction loans subject to program and lender requirements.",
  ],
  [
    "Is the initial construction draw an additional project cost?",
    "Not when that draw releases money already accounted for in the financed construction budget. The draw schedule describes when funds are disbursed; the cost budget describes what the project costs. Both documents should be reconciled before closing.",
  ],
  [
    "Should a builder deposit be added to the construction budget?",
    "Only if the deposit represents a real project cost that is not already included in the itemized budget. First confirm what the deposit covers, whether it has already been paid, and how the lender will treat it. Do not add the same cost twice.",
  ],
  [
    "Do I make mortgage payments while my VA one-time-close home is being built?",
    "The VA handbook generally starts regular mortgage payments at completion. Construction interest still accrues, and VA permits the Veteran to pay interest not covered by the reserve or after it runs out. Confirm the draw schedule, interest reserve, current housing expenses and permanent payment with the lender before closing.",
  ],
] as const;

export default function ConstructionLoansCharlottePage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: "Construction Loan Guide for Charlotte, NC",
        description:
          "Construction and one-time-close mortgage guidance covering land, builder review, appraisal, draws, and permanent financing in Charlotte and Lake Norman.",
        author: { "@id": `${origin}/#jacob-shope` },
        publisher: { "@id": `${origin}/#mpire-financial` },
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        dateModified: "2026-12-30",
        citation: [FANNIE_CTP_URL, FANNIE_SINGLE_CLOSE_URL, MECK_DEMOLITION_URL, VA_PURCHASE_URL, VA_HANDBOOK_URL, NC_CONTRACTOR_LOOKUP_URL, MECK_PERMIT_URL, IREDELL_PERMIT_URL],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Construction Loans in Charlotte, NC",
        author: { "@id": `${origin}/#jacob-shope` },
        isPartOf: { "@id": `${origin}/#website` },
        about: [
          { "@type": "Thing", name: "Construction loans" },
          { "@type": "Thing", name: "One-time-close construction financing" },
          { "@type": "Thing", name: "Construction-to-permanent financing" },
          { "@type": "Thing", name: "VA construction financing" },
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
          { "@type": "ListItem", position: 3, name: "Construction Loans Charlotte", item: pageUrl },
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
        <p className="font-semibold text-gold">Construction financing guidance</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy md:text-5xl">Construction Loans in Charlotte, NC</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-charcoal">
          Building a home adds more moving pieces than a standard purchase. The land, plans, builder, budget, appraisal, draw process, reserves, timeline, and permanent financing all need to work together.
        </p>
        <p className="mt-4 max-w-3xl text-charcoal">
          I&apos;m Jacob Shope, a Charlotte mortgage broker and Mortgage Loan Officer with Mpire Financial, NMLS# 2090979. I help clients and builders understand the financing path before construction starts so the loan structure supports the project instead of becoming another problem to solve later.
        </p>

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            ["One-time-close construction", "Some construction programs combine the construction phase and permanent mortgage into one closing, which can simplify the financing path."],
            ["Land and equity", "Owned land, a land purchase, and existing equity can affect how the transaction is structured and how much cash may be required."],
            ["Builder and project review", "Construction financing usually requires more documentation around the builder, plans, specifications, budget, and project timeline than a standard purchase."],
            ["Appraisal and completion", "The appraisal is based on the proposed completed home, and the draw process tracks progress as the project is built."],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-navy/5">
              <h2 className="text-xl font-bold text-navy">{title}</h2>
              <p className="mt-3 leading-relaxed text-charcoal">{body}</p>
            </div>
          ))}
        </section>

        <section className="mt-14 rounded-2xl bg-white p-8 ring-1 ring-navy/5">
          <h2 className="text-2xl font-bold text-navy">Why construction loans need more planning upfront</h2>
          <p className="mt-4 leading-relaxed text-charcoal">
            A normal home purchase is mostly about qualifying the borrower and approving an existing property. Construction financing adds project risk. That means the lender also needs to understand what is being built, who is building it, how the budget is structured, and how funds will be released as work is completed.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            I work with buyers, veterans, builders, and Realtors on construction scenarios across Charlotte, Lake Norman, and surrounding North Carolina markets. The earlier we review the plans, budget, land, and borrower profile, the easier it is to identify a workable path.
          </p>
        </section>

        <section className="mt-14 rounded-2xl bg-white p-8 ring-1 ring-navy/5">
          <h2 className="text-2xl font-bold text-navy">What to have ready before construction loan pre-approval</h2>
          <p className="mt-4 leading-relaxed text-charcoal">
            You do not have to have every selection finalized to start the conversation. These are the first items I ask for so we can identify the loan structure and any project-level issues before you commit to a closing date.
          </p>
          <ul className="mt-5 list-disc space-y-3 pl-6 leading-relaxed text-charcoal">
            <li><strong>Land:</strong> the property address or parcel, purchase contract if buying it, or deed and any land-loan balance if already owned.</li>
            <li><strong>Plans and scope:</strong> floor plans, proposed square footage, specifications, site work, and any unusual design or property features.</li>
            <li><strong>Builder:</strong> legal business name, license details where required, experience, construction contract or proposal, and target schedule.</li>
            <li><strong>Budget:</strong> itemized hard and soft costs, site preparation, utilities, permits, contingency, and how cost overruns would be handled.</li>
            <li><strong>Borrower:</strong> income and asset documents, expected funds available, credit profile, and whether the finished property will be your residence or an investment.</li>
          </ul>
          <p className="mt-4 leading-relaxed text-charcoal">
            A lender may require revisions, additional approvals, builder documentation, or a different closing structure. For help preparing your financing file, also see the <Link href="/mortgage-preapproval-charlotte" className="font-medium text-gold hover:underline">Charlotte mortgage pre-approval guide</Link>.
          </p>
        </section>

        <section className="mt-14 rounded-2xl border border-navy/10 bg-white p-8">
          <h2 className="text-2xl font-bold text-navy">How to reconcile the land price, builder deposit, and first construction draw</h2>
          <p className="mt-4 leading-relaxed text-charcoal">
            One of the most useful checks before a construction closing is separating <strong>what the project costs</strong> from
            <strong> when money is paid out</strong>. A draw schedule is not necessarily a list of new expenses. Likewise,
            a builder deposit should not be added twice if the underlying work is already included in the construction budget.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            For example, suppose the land price is $85,000 and the signed construction budget is $400,000.
            If the $400,000 already includes a $25,000 builder deposit, the land-plus-build subtotal is $485,000,
            before any additional loan costs, reserves, or items excluded from that budget. A $40,000 initial construction
            draw from that same budget would change the timing of disbursement, not increase the subtotal to $525,000.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            If the $25,000 deposit is actually a separate construction cost <em>outside</em> the signed $400,000 budget,
            the land-plus-build subtotal would instead be $510,000. The difference is $25,000, not the amount of the initial draw.
            These are illustrative figures, not a loan quote or a determination of how an individual lender will classify or fund the transaction.
          </p>
          <h3 className="mt-6 text-lg font-bold text-navy">The four documents I compare before treating a revised amount as final</h3>
          <ol className="mt-3 list-decimal space-y-3 pl-6 leading-relaxed text-charcoal">
            <li><strong>Signed builder contract and itemized budget:</strong> identify the actual scope, allowances, contingency, and all deposits.</li>
            <li><strong>Deposit receipts and credits:</strong> confirm what was paid, what work the payment covers, and whether it is already reflected in the budget.</li>
            <li><strong>Draw schedule:</strong> identify advances planned at closing versus payments released later for completed work.</li>
            <li><strong>Current lender worksheet and disclosures:</strong> reconcile land costs, construction costs, any financed reserves or fees, borrower funds, and loan amount to the approved structure.</li>
          </ol>
          <p className="mt-4 leading-relaxed text-charcoal">
            Owned land, land equity, and a new lot purchase can also change the available one-time-close structure.
            Fannie Mae&apos;s construction-to-permanent FAQs discuss single-close financing when the borrower already owns
            the lot and distinguish purchase treatment from a limited cash-out refinance. Those agency examples do not
            establish that every lender or VA, conventional, or investor construction program will follow the same rules.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <a href={FANNIE_CTP_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Fannie Mae: land ownership and single-closing FAQs</a>
            <Link href="/mortgage-closing-costs-charlotte" className="text-gold hover:underline">Understanding cash to close</Link>
            <Link href="/mortgage-appraisal-charlotte" className="text-gold hover:underline">Construction appraisal questions</Link>
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-navy/10 bg-white p-8">
          <h2 className="text-2xl font-bold text-navy">Buying land with an existing home or replacing an older house</h2>
          <p className="mt-4 leading-relaxed text-charcoal">
            A parcel does not have to look like a vacant building lot to be worth discussing with a construction lender.
            Fannie Mae&apos;s construction-to-permanent FAQ specifically allows a borrower to tear down an existing house
            on a lot the borrower already owns and rebuild through a single-closing transaction, subject to the remaining
            requirements. Its Selling Guide separately describes single-closing purchases that finance the lot acquisition
            and construction together. The teardown FAQ addresses already-owned land; it does not guarantee that a lender
            will accept a purchase of land with an existing dwelling, or finance demolition and removal costs.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            Before making an offer on acreage or an older home near Charlotte or Lake Norman, establish whether the plan
            is to renovate the existing dwelling or remove it and construct a new one. Ask the lender to confirm property
            eligibility, the timing of demolition, the treatment of any existing manufactured home and its title,
            and whether documented removal costs can be included in the approved construction budget.
            Do not begin demolition before coordinating with the lender, insurer, and local permitting authority.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            Obtain separate written estimates for removal, site preparation, utility disconnections and reconnections,
            and the proposed build. Confirm zoning, setbacks, well or septic capacity, and any required inspections for
            the exact parcel. Mecklenburg County publishes specific demolition and structure move-off permit guidance;
            requirements outside Mecklenburg must be checked with the appropriate jurisdiction.
            If you intend to stay in your current home while building, review current housing costs, available equity,
            and the proposed sale timeline with the lender before relying on those proceeds.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <a href={FANNIE_CTP_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Fannie Mae: construction FAQs, question 5</a>
            <a href={FANNIE_SINGLE_CLOSE_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Fannie Mae: single-closing purchase and refinance rules</a>
            <a href={MECK_DEMOLITION_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Mecklenburg demolition and move-off permits</a>
            <Link href="/bridge-loans-charlotte" className="text-gold hover:underline">Financing a move before selling your current home</Link>
            <Link href="/home-equity-heloc-charlotte" className="text-gold hover:underline">Home equity financing considerations</Link>
          </div>
        </section>

        <section className="mt-14 rounded-2xl bg-white p-8 ring-1 ring-navy/5">
          <h2 className="text-2xl font-bold text-navy">Charlotte and Lake Norman construction: verify the builder and permits</h2>
          <p className="mt-4 leading-relaxed text-charcoal">
            In North Carolina, confirm a general contractor&apos;s current license and the scope of work through the state licensing board. A contractor&apos;s license alone does not replace the lender&apos;s builder review. If the property is in Mecklenburg County, its Code Enforcement office publishes residential permit and plan-review information. For projects in Iredell County, including parts of the Lake Norman market, begin with Iredell County Development Services and confirm the applicable municipal requirements for the specific address.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            Before the construction contract and financing timeline are finalized, ask who is responsible for zoning checks, permitting, inspections, utility connections, and any septic or well approvals. The right office and permit sequence depend on the exact parcel, municipality, and work involved.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <a href={NC_CONTRACTOR_LOOKUP_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">NC General Contractors Licensing Board</a>
            <a href={MECK_PERMIT_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Mecklenburg County Permitting</a>
            <a href={IREDELL_PERMIT_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Iredell County Development Services</a>
          </div>
        </section>

        <section className="mt-14 rounded-2xl bg-white p-8 ring-1 ring-navy/5">
          <h2 className="text-2xl font-bold text-navy">Construction-to-permanent financing: what agency guidance confirms</h2>
          <p className="mt-4 leading-relaxed text-charcoal">
            Fannie Mae publishes specific guidance for construction-to-permanent loans, including single-closing transactions that convert from construction financing into permanent financing after completion. That is useful context when comparing one-time-close structures with other construction options.
          </p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
            <a href={FANNIE_CTP_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Fannie Mae construction-to-permanent FAQs</a>
          </div>
        </section>

        <section className="mt-14 rounded-2xl bg-white p-8 ring-1 ring-navy/5">
          <h2 className="text-2xl font-bold text-navy">VA construction financing: what the official guidance says</h2>
          <p className="mt-4 leading-relaxed text-charcoal">
            The U.S. Department of Veterans Affairs states that eligible borrowers can use a VA-backed purchase loan to build a new home. The VA Lenders Handbook also states that VA permits both one-time and two-time construction loans, subject to VA underwriting and lender requirements.
          </p>
          <h3 className="mt-6 text-lg font-bold text-navy">VA one-time-close interest, land costs and payments during the build</h3>
          <p className="mt-4 leading-relaxed text-charcoal">
            Chapter 7, Topic 2 of the VA Lenders Handbook distinguishes a VA one-time-close construction loan from a two-close transaction. For VA purposes, construction loans can be treated as purchases even when the Veteran already owns the land. That does not necessarily determine the transaction classification on federal disclosures or under a particular lender&apos;s requirements.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            For a one-time-close loan, VA identifies documented construction costs, the outstanding land balance, eligible interest and contingency reserves, and permits not already in the build contract as acquisition-cost components. If the land is owned free and clear, its original price or current value cannot be added to acquisition cost. The loan amount remains subject to the VA value limit and applicable funding fee, as well as lender review.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            Regular mortgage payments generally begin at completion, but construction interest is not free. The handbook permits an interest reserve and allows a Veteran to pay interest not covered by that reserve or after it is exhausted. Builder-responsibility fees must not be passed directly to the Veteran. Ask the lender how the reserve is calculated from the draw schedule, how delays are handled and what the permanent payment will be over the remaining loan term.
          </p>
          <h3 className="mt-6 text-lg font-bold text-navy">How construction interest changes as draws are released</h3>
          <p className="mt-4 leading-relaxed text-charcoal">
            For an illustrative construction loan using simple monthly interest on the outstanding disbursed balance, multiply the balance by the annual interest rate and divide by 12. At a hypothetical 8% annual rate, a $100,000 outstanding balance would accrue about $667 in a full month; a $300,000 balance would accrue about $2,000, and a $500,000 balance about $3,333. The same rate can produce very different interest costs as the build progresses.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            To estimate a reserve, list the opening balance, the amount and expected date of each draw, and the projected completion date. Add the estimated interest for each period, including any land payoff or other financed amounts on which interest accrues. Actual interest can depend on daily balances, day-count conventions, timing and the loan agreement. A delayed build may increase the amount needed. These figures are educational examples, not a current rate offer, a required VA reserve formula or an estimate of the permanent mortgage payment.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            If you are renting or paying another mortgage while building in Charlotte or Lake Norman, plan for those expenses until you move. Ask the lender how it will evaluate your existing housing obligations, debt-to-income ratio and VA residual income for the specific loan. A payment deferral during construction is not a guarantee that current housing expenses are excluded from underwriting.
          </p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
            <Link href="/mortgage-dti-charlotte" className="text-gold hover:underline">Understanding debt-to-income</Link>
            <Link href="/va-loans-charlotte" className="text-gold hover:underline">Charlotte VA loan guidance</Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
            <a href={VA_PURCHASE_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">VA purchase loan guidance</a>
            <a href={VA_HANDBOOK_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">VA Lenders Handbook, Chapter 7</a>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold text-navy">Building a home to live in or building an investment?</h2>
          <p className="mt-4 leading-relaxed text-charcoal">
            The intended use of the finished property matters. A primary-residence construction loan and a non-owner-occupied build can have different down payment, reserve, builder-experience, appraisal, and permanent-financing requirements. A loan intended for a personal residence should not be presented as financing for a speculative build or rental property.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            For an investment build in Charlotte or Lake Norman, I start with the land position, plans and budget, the builder&apos;s experience, projected completion value, cash available, and the plan to sell or hold the property. These details help determine which financing paths are worth reviewing. Terms and availability are lender- and project-specific, and no approval or financing percentage is guaranteed.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 font-medium">
            <Link href="/investment-property-loans-charlotte" className="text-gold hover:underline">Charlotte Investment Property Financing</Link>
            <Link href="/bridge-loans-charlotte" className="text-gold hover:underline">Bridge &amp; Short-Term Loans</Link>
            <Link href="/dscr-loans-charlotte" className="text-gold hover:underline">DSCR Loans for Finished Rentals</Link>
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-navy/10 bg-white p-8">
          <h2 className="text-2xl font-bold text-navy">Construction financing topics to review early</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal">
            Construction files often touch several other mortgage decisions. Reviewing these topics early can make the financing plan clearer before the build is underway.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
            <Link href="/va-loans-charlotte" className="rounded-full border border-navy/20 px-4 py-2 text-navy hover:border-gold hover:text-gold">VA Loans in Charlotte</Link>
            <Link href="/mortgage-appraisal-charlotte" className="rounded-full border border-navy/20 px-4 py-2 text-navy hover:border-gold hover:text-gold">Mortgage Appraisals</Link>
            <Link href="/mortgage-income-employment-charlotte" className="rounded-full border border-navy/20 px-4 py-2 text-navy hover:border-gold hover:text-gold">Income & Employment</Link>
            <Link href="/mortgage-preapproval-charlotte" className="rounded-full border border-navy/20 px-4 py-2 text-navy hover:border-gold hover:text-gold">Mortgage Pre-Approval</Link>
            <Link href="/service-areas/charlotte" className="rounded-full border border-navy/20 px-4 py-2 text-navy hover:border-gold hover:text-gold">Charlotte Mortgage Options</Link>
            <Link href="/service-areas/lake-norman" className="rounded-full border border-navy/20 px-4 py-2 text-navy hover:border-gold hover:text-gold">Lake Norman Mortgage Options</Link>
          </div>
        </section>

        <section className="mt-14 rounded-2xl bg-white p-8 ring-1 ring-navy/5">
          <h2 className="text-2xl font-bold text-navy">Common construction loan questions</h2>
          <div className="mt-6 space-y-6">
            {FAQS.map(([question, answer]) => (
              <div key={question}>
                <h3 className="font-semibold text-navy">{question}</h3>
                <p className="mt-2 leading-relaxed text-charcoal">{answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-14">
          <AuthorBox />
        </div>

        <section className="mt-14 flex flex-wrap gap-4">
          <Link href="/contact" className="rounded-lg bg-gold px-5 py-3 font-semibold text-white hover:bg-gold/90">Send Jacob a Construction Scenario</Link>
          <Link href="/mortgage-guides" className="rounded-lg border border-navy/20 px-5 py-3 font-semibold text-navy hover:border-gold hover:text-gold">More Mortgage Guides</Link>
        </section>
      </section>
    </div>
  );
}
