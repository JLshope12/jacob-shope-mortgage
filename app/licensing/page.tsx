import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";

const JACOB_NMLS_URL = "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/2090979";
const NMLS_SEARCH_URL = "https://www.nmlsconsumeraccess.org/";
const NC_LICENSE_SEARCH_URL = "https://nccob.nc.gov/financial-institutions/mortgage/search-mortgage-licensees";
const BLOC_PROFILE_URL = "https://www.businessleadersofcharlotte.com/Sys/PublicProfile/75758528";
const MPIRE_URL = "https://www.mpirefinancialgroup.com/";
const LINKEDIN_URL = "https://www.linkedin.com/in/jacob-shope-9b8972282";
const GOOGLE_BUSINESS_URL =
  "https://www.google.com/maps/search/?api=1&query=Jacob+Shope+Mortgage+Broker&query_place_id=ChIJoYVzko0AvIcRA-l3WlYdLW8";

export const metadata = {
  title: "Jacob Shope Licensing | NMLS# 2090979 | Mpire Financial",
  description:
    "Licensing and disclosure information for Jacob Shope, Mortgage Loan Officer NMLS# 2090979 with Mpire Financial Group LLC, NMLS# 2108504.",
  alternates: { canonical: "/licensing" },
  authors: [{ name: "Jacob Shope", url: "/about" }],
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://jacobshopemortgage.com/licensing#webpage",
  url: "https://jacobshopemortgage.com/licensing",
  name: "Jacob Shope Licensing and Disclosures",
  about: { "@id": "https://jacobshopemortgage.com/#jacob-shope" },
  publisher: { "@id": "https://jacobshopemortgage.com/#mpire-financial" },
  isPartOf: { "@id": "https://jacobshopemortgage.com/#website" },
  dateModified: "2026-11-29",
  citation: [JACOB_NMLS_URL, NMLS_SEARCH_URL, NC_LICENSE_SEARCH_URL, MPIRE_URL, LINKEDIN_URL, GOOGLE_BUSINESS_URL, BLOC_PROFILE_URL],
};

export default function LicensingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LegalPage
        title="Licensing and Disclosures"
        updated="November 29, 2026"
        sections={[
          {
            title: "Jacob Shope",
            content: (
              <>
                <p>Jacob Shope, Mortgage Loan Officer, NMLS# 2090979.</p>
                <p>
                  Mortgage guidance and educational resources on this site are associated with Jacob Shope and his work with Mpire Financial Group LLC.
                </p>
                <p>
                  <Link className="font-medium text-gold underline" href="/about" rel="author">
                    About Jacob Shope
                  </Link>
                </p>
              </>
            ),
          },
          {
            title: "Mpire Financial Group LLC",
            content: (
              <>
                <p>Mpire Financial Group LLC, NMLS# 2108504.</p>
                <p>189 S Orange Ave #2020, Orlando, FL 32801.</p>
                <p>
                  <a
                    className="font-medium text-gold underline"
                    href={MPIRE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Mpire Financial official website
                  </a>
                </p>
              </>
            ),
          },
          {
            title: "Consumer verification",
            content: (
              <>
              <p>
                Verify Jacob Shope&apos;s NMLS# 2090979 directly through{" "}
                <a
                  className="font-medium text-gold underline"
                  href={JACOB_NMLS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  NMLS Consumer Access
                </a>
                .
              </p>
              <p>
                You can also search for the company using NMLS# 2108504 at{" "}
                <a className="font-medium text-gold underline" href={NMLS_SEARCH_URL} target="_blank" rel="noopener noreferrer">
                  the official NMLS Consumer Access website
                </a>
                . Review both records for authorization in the state where the property is located.
                North Carolina consumers can also use the{" "}
                <a className="font-medium text-gold underline" href={NC_LICENSE_SEARCH_URL} target="_blank" rel="noopener noreferrer">
                  NC Office of the Commissioner of Banks mortgage licensee search
                </a>
                .
              </p>
              <p>
                My{" "}
                <a className="font-medium text-gold underline" href={BLOC_PROFILE_URL} target="_blank" rel="noopener noreferrer">
                  Business Leaders of Charlotte member profile
                </a>{" "}
                lists my mortgage role, company affiliation and website. Membership is separate from regulatory licensing.
              </p>
              </>
            ),
          },
          {
            title: "Official Jacob Shope profiles",
            content: (
              <p>
                Website: {" "}
                <Link className="font-medium text-gold underline" href="/">
                  jacobshopemortgage.com
                </Link>
                . Verified profile links: {" "}
                <a
                  className="font-medium text-gold underline"
                  href={GOOGLE_BUSINESS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Business Profile
                </a>
                ,{" "}
                <a
                  className="font-medium text-gold underline"
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer me"
                >
                  LinkedIn
                </a>
                ,{" "}
                <a
                  className="font-medium text-gold underline"
                  href="https://www.instagram.com/jlshopeloans/"
                  target="_blank"
                  rel="noopener noreferrer me"
                >
                  Instagram @jlshopeloans
                </a>{" "}
                and{" "}
                <a
                  className="font-medium text-gold underline"
                  href="https://www.facebook.com/jacob.shope.33"
                  target="_blank"
                  rel="noopener noreferrer me"
                >
                  Facebook
                </a>
                .
              </p>
            ),
          },
          {
            title: "General disclosure",
            content: (
              <p>
                All loan programs, rates, terms, and conditions are subject to change without notice. Other restrictions and limitations may apply. This is not a commitment to lend or extend credit. All loans are subject to credit approval. Equal Housing Opportunity.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
