import Link from "next/link";
import { ContactContent } from "./ContactContent";

const origin = "https://jacobshopemortgage.com";
const pageUrl = `${origin}/contact`;
const NMLS_URL = "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/2090979";
const MPIRE_URL = "https://www.mpirefinancialgroup.com/";
const BLOC_PROFILE_URL = "https://www.businessleadersofcharlotte.com/Sys/PublicProfile/75758528";
const NCCOB_URL = "https://nccob.nc.gov/financial-institutions/mortgage/search-mortgage-licensees";
const CFPB_LICENSE_URL = "https://www.consumerfinance.gov/ask-cfpb/is-there-any-way-i-can-check-to-see-if-the-company-or-person-i-contact-is-permitted-to-make-or-broker-mortgage-loans-en-133/";
const LINKEDIN_URL = "https://www.linkedin.com/in/jacob-shope-9b8972282";
const GOOGLE_BUSINESS_URL =
  "https://www.google.com/maps/search/?api=1&query=Jacob+Shope+Mortgage+Broker&query_place_id=ChIJoYVzko0AvIcRA-l3WlYdLW8";

export const metadata = {
  title: "Contact Jacob Shope | Charlotte Mortgage Broker",
  description:
    "Get in touch with Jacob Shope, Charlotte NC mortgage loan officer. Call (704) 614-5340 or fill out the form to get started.",
  alternates: { canonical: "/contact" },
  authors: [{ name: "Jacob Shope", url: "/about" }],
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${pageUrl}#contact-page`,
  url: pageUrl,
  name: "Contact Jacob Shope",
  dateModified: "2026-11-30",
  isPartOf: { "@id": `${origin}/#website` },
  about: { "@id": `${origin}/#jacob-shope` },
  mainEntity: { "@id": `${origin}/#jacob-shope` },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <ContactContent />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">Verify who you are working with</p>
          <h2 className="mt-2 text-2xl font-bold text-navy">Jacob Shope · Mpire Financial · NMLS# 2090979</h2>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-charcoal">
            Before sharing financial information or beginning a mortgage application, use NMLS Consumer Access to look up Jacob Shope (NMLS# 2090979) and Mpire Financial Group LLC (NMLS# 2108504). The North Carolina Commissioner of Banks also provides a state mortgage licensee search. Jacob&apos;s Business Leaders of Charlotte directory profile lists his mortgage role, company, and contact details; it is not a substitute for checking licensing.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm font-medium">
            <a href={NMLS_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">NMLS Consumer Access</a>
            <a href={MPIRE_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Mpire Financial</a>
            <a href={GOOGLE_BUSINESS_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Google Business &amp; Reviews</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer me" className="text-gold hover:underline">LinkedIn</a>
            <a href={BLOC_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Business Leaders of Charlotte member profile</a>
            <a href={NCCOB_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">NC mortgage licensee search</a>
            <a href={CFPB_LICENSE_URL} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">CFPB: how to verify a mortgage professional</a>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm font-medium">
            <Link href="/about" className="text-navy hover:underline">About Jacob</Link>
            <Link href="/licensing" className="text-navy hover:underline">Licensing &amp; disclosures</Link>
            <Link href="/mortgage-preapproval-charlotte" className="text-navy hover:underline">What to prepare for pre-approval</Link>
            <Link href="/service-areas/lake-norman" className="text-navy hover:underline">Lake Norman mortgage guidance</Link>
          </div>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-charcoal">
            The contact form is for general questions. Please do not include Social Security numbers, bank account numbers, passwords, or sensitive loan documents. Ask about the appropriate way to submit documents for your application.
          </p>
        </div>
      </section>
    </>
  );
}
