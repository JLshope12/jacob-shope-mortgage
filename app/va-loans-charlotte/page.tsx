import Link from "next/link";
import { AuthorBox } from "@/components/seo/AuthorBox";

const origin = "https://jacobshopemortgage.com";
const pageUrl = `${origin}/va-loans-charlotte`;
const VA_ELIGIBILITY_URL = "https://www.va.gov/housing-assistance/home-loans/eligibility/";
const VA_PURCHASE_URL = "https://www.va.gov/housing-assistance/home-loans/loan-types/purchase-loan/";
const VA_BUYING_PROCESS_URL = "https://www.va.gov/housing-assistance/home-loans/home-buying-process/";
const VA_COE_URL = "https://www.va.gov/housing-assistance/home-loans/how-to-request-coe/";
const VA_COSTS_URL = "https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/";
const VA_LIMITS_URL = "https://www.va.gov/housing-assistance/home-loans/loan-limits/";
const VA_ESCAPE_URL = "https://www.benefits.va.gov/homeloans/escape-clause.asp";

const MECK_VETERANS_URL = "https://css.mecknc.gov/veterans-services";
const IREDELL_VETERANS_URL = "https://www.iredellcountync.gov/426/Veteran-Services";
const NC_DISABLED_VETERAN_TAX_URL = "https://www.milvets.nc.gov/benefits-services/veterans-property-tax-relief";
const MECK_DISABLED_VETERAN_TAX_URL = "https://tax.mecknc.gov/tax-relief-programs/disabled-veterans-homestead-exclusion";
const IREDELL_DISABLED_VETERAN_TAX_URL = "https://www.iredellcountync.gov/408/Disabled-Veteran-Property-Tax-Homestead-";


export const metadata = {
  title: "VA Loans Charlotte NC | Jacob Shope Mortgage",
  description:
    "VA mortgage guidance in Charlotte and Lake Norman from Jacob Shope, Mortgage Loan Officer with Mpire Financial, NMLS# 2090979.",
  alternates: { canonical: "/va-loans-charlotte" },
  authors: [{ name: "Jacob Shope", url: "/about" }],
};

const FAQS = [
  ["Who can use a VA loan?", "VA loans are designed for eligible veterans, active-duty service members, and certain surviving spouses. Eligibility and entitlement are confirmed through the VA."],
  ["Do VA loans require a down payment?", "Many eligible VA borrowers can purchase with no down payment, although the final structure depends on entitlement, the property, the loan amount, and the full file."],
  ["Are VA appraisals different?", "VA appraisals include both a value opinion and minimum property requirement review. I help borrowers and Realtors understand the process before issues become surprises."],
  ["Can VA loans be used around Charlotte and Lake Norman?", "Yes. VA financing is widely used for eligible properties throughout Charlotte, Huntersville, Cornelius, Davidson, Mooresville, and the greater Lake Norman area."],
  ["Does a Certificate of Eligibility mean my VA loan is approved?", "No. A COE confirms eligibility for the VA home loan benefit. The lender still reviews income, credit, debts, assets, and the property before approving a loan."],
  ["Does the VA 4% seller-concession limit apply to every seller-paid closing cost?", "No. VA distinguishes ordinary buyer closing costs from seller concessions. Seller concessions such as paying the VA funding fee are subject to a 4% limit based on reasonable value; ordinary closing-cost credits are treated separately."],
  ["Can I use a VA loan again if I already have one?", "Possibly. A lender can review the entitlement charged on your COE and determine what remains for another eligible primary-residence purchase. A down payment may be needed when entitlement is limited."],
  ["What happens if the VA appraisal comes in below the contract price?", "When the VA escape clause applies, the buyer may renegotiate, proceed with an approved financing structure and cover the gap, or cancel without forfeiting earnest money. A reconsideration of value may also be requested. Other deposits and cancellation reasons need separate contract review."],
  ["Is a VA appraisal the same as a home inspection?", "No. VA explains that its appraisal estimates market value and does not replace a separate home inspection."],
] as const;

export default function VALoansCharlottePage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: "VA Loans in Charlotte, NC: Eligibility, Costs and Purchase Planning",
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        dateModified: "2027-01-01",
        author: { "@id": `${origin}/#jacob-shope` },
        publisher: { "@id": `${origin}/#mpire-financial` },
        citation: [VA_ELIGIBILITY_URL, VA_PURCHASE_URL, VA_BUYING_PROCESS_URL, VA_COE_URL, VA_COSTS_URL, VA_LIMITS_URL, VA_ESCAPE_URL, MECK_VETERANS_URL, IREDELL_VETERANS_URL, NC_DISABLED_VETERAN_TAX_URL, MECK_DISABLED_VETERAN_TAX_URL, IREDELL_DISABLED_VETERAN_TAX_URL],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "VA Loans in Charlotte, NC",
        description:
          "VA mortgage guidance for eligible veterans, active-duty service members, and military families buying in Charlotte and Lake Norman.",
        author: { "@id": `${origin}/#jacob-shope` },
        isPartOf: { "@id": `${origin}/#website` },
        citation: [VA_ELIGIBILITY_URL, VA_PURCHASE_URL, VA_BUYING_PROCESS_URL, VA_COE_URL, VA_COSTS_URL, VA_LIMITS_URL, VA_ESCAPE_URL, MECK_VETERANS_URL, IREDELL_VETERANS_URL, NC_DISABLED_VETERAN_TAX_URL, MECK_DISABLED_VETERAN_TAX_URL, IREDELL_DISABLED_VETERAN_TAX_URL],
        about: [
          { "@type": "Thing", name: "VA home loans" },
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
          { "@type": "ListItem", position: 3, name: "VA Loans in Charlotte", item: pageUrl },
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
        <p className="font-semibold text-gold">Updated January 1, 2027 · VA mortgage guidance from Jacob Shope</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy md:text-5xl">VA Loans in Charlotte, NC</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-charcoal">
          I help eligible veterans, active-duty service members, and military families understand how VA financing fits a Charlotte or Lake Norman home purchase. My focus is not just getting a pre-approval. It is making sure you and your Realtor understand the financing, appraisal process, timing, and what matters before an offer is written.
        </p>
        <p className="mt-4 max-w-3xl text-charcoal">
          I&apos;m Jacob Shope, a Charlotte mortgage broker, Charlotte Fire Department captain, and Mortgage Loan Officer with Mpire Financial, NMLS# 2090979.
        </p>

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            ["Pre-approval before the offer", "A strong VA purchase starts with a complete review of income, assets, credit, entitlement, and the expected property type before you shop."],
            ["Realtor communication", "I work directly with agents so financing questions, appraisal timing, seller concerns, and contract details are addressed early."],
            ["Local property context", "Charlotte and Lake Norman include condos, new construction, higher-priced homes, manufactured homes, and properties with unique appraisal considerations."],
            ["Problem solving", "VA files can be straightforward or complex. My job is to explain what matters, identify issues early, and keep the transaction moving."],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-navy/5">
              <h2 className="text-xl font-bold text-navy">{title}</h2>
              <p className="mt-3 leading-relaxed text-charcoal">{body}</p>
            </div>
          ))}
        </section>

        <section className="mt-14 rounded-2xl border border-navy/10 bg-white p-7 md:p-8">
          <h2 className="text-2xl font-bold text-navy">Before a VA offer: confirm your benefit and your budget</h2>
          <p className="mt-4 leading-relaxed text-charcoal">
            A Certificate of Eligibility (COE) confirms that you qualify for the VA home loan benefit. It is not a final mortgage approval.
            VA says you can request a COE online, by mail, or in many cases through your lender. Veterans may need a DD214,
            while active-duty service members may need a signed statement of service.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            I review the COE together with income, credit, existing debts, available cash, and your intended property before recommending a purchase range.
            Around Charlotte and Lake Norman, it is also worth checking property taxes, insurance, homeowners association dues,
            and whether the property has financing requirements that could affect the offer.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <a href={VA_COE_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">VA: How to request a COE</a>
            <Link href="/mortgage-preapproval-charlotte" className="text-gold hover:underline">Charlotte pre-approval checklist</Link>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-navy/10 bg-white p-7 md:p-8">
          <h2 className="text-2xl font-bold text-navy">VA entitlement and buying again in Charlotte or Lake Norman</h2>
          <p className="mt-4 leading-relaxed text-charcoal">
            Full VA entitlement does not have an agency loan-limit cap, but the lender still determines whether the borrower qualifies and the appraisal must support the financing. That distinction matters for higher-priced Lake Norman properties. VA purchase financing is for a home the borrower intends to occupy, not a vacation home or a purely investment purchase.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            If some entitlement is still tied to an earlier VA loan, the calculation changes. The VA directs lenders to start with 25% of the applicable one-unit county conforming limit and subtract the entitlement already charged on the COE. For example, using a hypothetical county limit of $800,000 and $60,000 of previously charged entitlement leaves $140,000. Multiplying that amount by four gives a $560,000 illustrative zero-down threshold under the usual 25% coverage approach. A larger purchase may require a down payment. This is not the actual Charlotte county limit or a loan approval; the COE, current county limit, appraisal and lender requirements must be reviewed.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <a href={VA_LIMITS_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">VA: entitlement and loan limits</a>
            <Link href="/charlotte-mortgage-loan-limits-2026" className="text-gold hover:underline">Charlotte 2026 and 2027 loan limits</Link>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-navy/10 bg-white p-7 md:p-8">
          <h2 className="text-2xl font-bold text-navy">VA closing costs, seller credits and inspections</h2>
          <p className="mt-4 leading-relaxed text-charcoal">
            No down payment does not mean there are no expenses to plan for. VA purchase borrowers should review the Loan Estimate,
            appraisal and inspection expenses, prepaid items, and any VA funding fee that applies. Some borrowers are exempt from
            the funding fee, including certain borrowers receiving VA disability compensation. VA generally permits financing
            the funding fee on a purchase loan, but not simply adding other closing costs to the loan amount.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            The VA makes an important distinction when negotiating seller credits: ordinary loan closing costs are separate from
            the 4% limit on seller concessions. Certain benefits, such as a seller paying the VA funding fee, count as concessions.
            What is usable still depends on the actual charges, contract and lender review. This can be more useful to plan
            before writing an offer than assuming every seller credit follows the same limit.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            VA also explains that a VA appraisal is not a home inspection. Buyers should consider a separate inspection to
            evaluate the condition of the home. For a house with unique features or construction near Lake Norman, I work
            with the buyer and Realtor to review property and appraisal considerations early.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <a href={VA_COSTS_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">VA: Funding fee and closing costs (updated October 5, 2026)</a>
            <Link href="/seller-concessions-north-carolina" className="text-gold hover:underline">Seller credit planning in North Carolina</Link>
            <Link href="/mortgage-appraisal-charlotte" className="text-gold hover:underline">Charlotte mortgage appraisal guide</Link>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-navy/10 bg-white p-7 md:p-8">
          <h2 className="text-2xl font-bold text-navy">The VA escape clause and a low appraisal</h2>
          <p className="mt-4 leading-relaxed text-charcoal">
            VA requires the buyer and seller to sign the escape clause when the purchase contract is executed before the VA Notice of Value, including applicable new construction contracts. If the VA value is below the agreed price, the buyer can seek a lower price, elect to proceed with the necessary funds and lender approval, or use the clause to exit without forfeiting earnest money. The buyer may also ask the lender to pursue a reconsideration of value using relevant evidence.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            North Carolina contracts may involve a separate due diligence fee as well as earnest money, and a builder may collect upgrade deposits. Do not assume every deposit will be returned or that the clause covers a cancellation for a reason unrelated to value. Review the exact contract and deposit terms with your Realtor and closing attorney before committing funds.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <a href={VA_ESCAPE_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">VA: escape clause requirements</a>
            <Link href="/first-time-homebuyer-charlotte" className="text-gold hover:underline">North Carolina due diligence and earnest money</Link>
            <Link href="/mortgage-appraisal-charlotte" className="text-gold hover:underline">Appraisal and reconsideration of value</Link>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-bold tracking-tight text-navy">Common VA mortgage questions</h2>
          <div className="mt-6 space-y-5">
            {FAQS.map(([question, answer]) => (
              <div key={question} className="rounded-xl bg-white p-6 ring-1 ring-navy/5">
                <h3 className="font-semibold text-navy">{question}</h3>
                <p className="mt-2 leading-relaxed text-charcoal">{answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-charcoal/10 bg-white p-7 md:p-8">
          <h2 className="text-2xl font-bold text-navy">Official VA home loan resources</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal">
            For benefit eligibility and program rules, I use the Department of Veterans Affairs as the primary source. These official VA resources explain eligibility, how to request a Certificate of Eligibility, VA-backed purchase loans, funding fees and closing costs, and the home-buying process.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <a href={VA_ELIGIBILITY_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">VA home loan eligibility</a>
            <a href={VA_PURCHASE_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">VA-backed purchase loans</a>
            <a href={VA_BUYING_PROCESS_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">VA home-buying process</a>
            <a href={VA_COE_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">How to request a COE</a>
            <a href={VA_COSTS_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Funding fee and closing costs</a>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-navy/10 bg-white p-7 md:p-8">
          <h2 className="text-2xl font-bold text-navy">Local veteran benefit resources in Charlotte and Lake Norman</h2>
          <p className="mt-4 leading-relaxed text-charcoal">
            If you have questions about military service records, disability benefit claims, or other VA benefits before buying a home,
            local county veterans service offices can be a useful starting point. Mecklenburg County provides benefits counseling
            and claims assistance; Iredell County provides benefits navigation and has offices in Statesville and Mooresville.
            These are public resources, not mortgage lenders or endorsements of my services.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            For the mortgage itself, I review your Certificate of Eligibility, financing eligibility and property requirements separately.
            If a benefit decision is pending, let your loan officer know early so the lender can verify any effect on qualifying income
            or the VA funding fee rather than assuming a future benefit or exemption.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <a href={MECK_VETERANS_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Mecklenburg County Veterans Services</a>
            <a href={IREDELL_VETERANS_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Iredell County Veteran Services</a>
            <Link href="/service-areas/mooresville" className="text-gold hover:underline">Mooresville mortgage guidance</Link>
            <Link href="/mortgage-income-employment-charlotte" className="text-gold hover:underline">Mortgage income documentation</Link>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-navy/10 bg-white p-7 md:p-8">
          <h2 className="text-2xl font-bold text-navy">North Carolina property tax relief for qualifying disabled veterans</h2>
          <p className="mt-4 leading-relaxed text-charcoal">
            North Carolina offers a disabled veteran homestead exclusion that removes the first $45,000 of assessed value
            from taxation on a qualifying owner&apos;s permanent residence. It is not a $45,000 reduction in the tax bill
            or a blanket exemption for every VA borrower. Qualifying veterans with a permanent and total service-connected
            disability or eligible specially adapted housing benefits, and certain surviving spouses, may qualify.
            Ownership, occupancy, service and other eligibility requirements apply. The program has no age or income limit.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            For illustration, a qualifying residence assessed at $400,000 would have $355,000 of taxable value after the
            exclusion, before any other applicable adjustments. At a hypothetical combined tax rate of $0.80 per $100 of
            taxable value, the exclusion would reduce annual taxes by $360, or $30 per month. Actual county and municipal
            rates, assessments and charges vary; this is not a local tax quote.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            The state directs applicants to obtain certification using Form NCDVA-9 and submit it with Form AV-9 to the
            county tax office. The timely filing deadline is generally June 1; eligibility is assessed as of January 1.
            If you are purchasing a home, confirm the applicable tax year and eligibility with the county assessor.
            I would not assume reduced taxes in a mortgage payment or qualification estimate until the lender verifies
            the appropriate treatment. This state property tax benefit is separate from the federal VA funding fee exemption.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <a href={NC_DISABLED_VETERAN_TAX_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">NC Department of Military and Veterans Affairs: property tax relief</a>
            <a href={MECK_DISABLED_VETERAN_TAX_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Mecklenburg County: disabled veterans homestead exclusion</a>
            <a href={IREDELL_DISABLED_VETERAN_TAX_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Iredell County: disabled veteran exclusion</a>
            <Link href="/calculators/payment" className="text-gold hover:underline">Estimate a mortgage payment</Link>
            <Link href="/service-areas/charlotte" className="text-gold hover:underline">Charlotte mortgage guidance</Link>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-navy">Related Charlotte mortgage guidance</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal">
            A VA approval still depends on the complete borrower and property file. These guides explain the parts of the process that most often come up before and after an offer.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <Link href="/mortgage-preapproval-charlotte" className="text-gold hover:underline">Mortgage Pre-Approval</Link>
            <Link href="/mortgage-credit-score-charlotte" className="text-gold hover:underline">Mortgage Credit</Link>
            <Link href="/mortgage-appraisal-charlotte" className="text-gold hover:underline">Mortgage Appraisals</Link>
            <Link href="/construction-loans-charlotte" className="text-gold hover:underline">Construction Loans</Link>
            <Link href="/service-areas/lake-norman" className="text-gold hover:underline">Lake Norman Mortgage Guidance</Link>
          </div>
        </section>

        <div className="mt-14">
          <AuthorBox />
        </div>

        <section className="mt-14 rounded-2xl bg-navy p-8 text-white">
          <h2 className="text-2xl font-bold">Talk through a VA scenario with Jacob</h2>
          <p className="mt-3 max-w-3xl text-white/85">Whether you are months away from buying or already looking at a property, I can help you understand the financing before you make the next move.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/contact" className="rounded-lg bg-gold px-5 py-3 font-semibold text-white hover:bg-gold/90">Ask About a VA Loan</Link>
            <Link href="/mortgage-guides" className="rounded-lg border border-white/40 px-5 py-3 font-semibold text-white hover:bg-white hover:text-navy">Mortgage Guides</Link>
          </div>
        </section>
      </section>
    </div>
  );
}
