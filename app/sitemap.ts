import type { MetadataRoute } from "next";
import { getAllServiceAreaSlugs } from "@/data/service-areas";
import { LOAN_PROGRAMS } from "@/data/loan-programs";

const origin = "https://jacobshopemortgage.com";
const siteRefreshDate = new Date("2026-09-20T00:00:00-04:00");
const homeRefreshDate = new Date("2026-12-01T00:00:00-05:00");
const serviceHubRefreshDate = new Date("2026-12-23T00:00:00-05:00");
const homeBuyingGuideRefreshDate = new Date("2026-12-13T00:00:00-05:00");
const firstResponderRefreshDate = new Date("2026-12-15T00:00:00-05:00");
const aboutRefreshDate = new Date("2026-11-21T00:00:00-05:00");
const firstTimeBuyerRefreshDate = new Date("2026-12-26T00:00:00-05:00");
const downPaymentAssistanceRefreshDate = new Date("2026-12-24T00:00:00-05:00");
const investorConstructionRefreshDate = new Date("2026-12-14T00:00:00-05:00");
const constructionGuideRefreshDate = new Date("2026-12-30T00:00:00-05:00");
const sellerConcessionsRefreshDate = new Date("2026-10-25T00:00:00-04:00");
const charlotteServiceRefreshDate = new Date("2026-11-18T00:00:00-05:00");
const huntersvilleServiceRefreshDate = new Date("2026-11-18T00:00:00-05:00");
const lakeNormanServiceRefreshDate = new Date("2026-12-12T00:00:00-05:00");
const corneliusServiceRefreshDate = new Date("2026-11-16T00:00:00-05:00");
const mooresvilleServiceRefreshDate = new Date("2026-11-16T00:00:00-05:00");
const concordServiceRefreshDate = new Date("2026-11-19T00:00:00-05:00");
const gastoniaServiceRefreshDate = new Date("2026-11-20T00:00:00-05:00");
const lakeNormanTownRefreshDate = new Date("2026-11-22T00:00:00-05:00");
const indianTrailRefreshDate = new Date("2026-11-23T00:00:00-05:00");
const licensingRefreshDate = new Date("2026-11-29T00:00:00-05:00");
const contactRefreshDate = new Date("2026-11-30T00:00:00-05:00");
const creditGuideRefreshDate = new Date("2026-12-21T00:00:00-05:00");
const loanLimitsRefreshDate = new Date("2026-12-07T00:00:00-05:00");
const brokerVsLenderRefreshDate = new Date("2026-11-04T00:00:00-05:00");
const vaGuideRefreshDate = new Date("2027-01-01T00:00:00-05:00");
const dscrGuideRefreshDate = new Date("2026-11-01T00:00:00-04:00");
const mortgageGuidesRefreshDate = new Date("2026-11-27T00:00:00-05:00");
const insightsRefreshDate = new Date("2026-11-28T00:00:00-05:00");
const preapprovalRefreshDate = new Date("2026-12-27T00:00:00-05:00");
const closingCostsRefreshDate = new Date("2026-11-12T00:00:00-05:00");
const incomeEmploymentRefreshDate = new Date("2026-11-11T00:00:00-05:00");
const affordabilityRefreshDate = new Date("2026-11-10T00:00:00-05:00");
const appraisalGuideRefreshDate = new Date("2026-12-04T00:00:00-05:00");
const programLimitsRefreshDate = new Date("2026-12-19T00:00:00-05:00");
const fhaComparisonRefreshDate = new Date("2026-12-20T00:00:00-05:00");
const updatedProgramLimitRoutes = new Set(["/loan-programs/conventional", "/loan-programs/fha", "/loan-programs/jumbo"]);
const consolidatedProgramSlugs = new Set(["first-time-buyer", "va"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const mainRoutes = [
    "", "/about", "/apply", "/book", "/blog", "/calculators", "/calculators/payment",
    "/calculators/affordability", "/calculators/refinance", "/calculators/amortization",
    "/contact", "/faq", "/licensing", "/loan-programs", "/mortgage-guides", "/newsletter", "/rates",
    "/service-areas", "/down-payment-assistance-charlotte", "/va-loans-charlotte",
    "/first-time-homebuyer-charlotte", "/first-responder-home-loans-charlotte",
    "/charlotte-home-buying-mortgage-guide", "/charlotte-housing-market-september-2026",
    "/charlotte-mortgage-loan-limits-2026", "/investment-property-loans-charlotte",
    "/construction-loans-charlotte", "/mortgage-broker-vs-lender-charlotte",
    "/mortgage-preapproval-charlotte", "/mortgage-credit-score-charlotte",
    "/mortgage-dti-charlotte", "/mortgage-income-employment-charlotte",
    "/seller-concessions-north-carolina", "/refinance-charlotte",
    "/home-equity-heloc-charlotte", "/how-much-house-can-i-afford-charlotte",
    "/mortgage-closing-costs-charlotte", "/mortgage-appraisal-charlotte",
    "/fha-vs-conventional-charlotte", "/dscr-loans-charlotte",
    "/private-mortgage-insurance-charlotte", "/cash-out-refinance-charlotte",
    "/bridge-loans-charlotte",
  ];
  const serviceRoutes = getAllServiceAreaSlugs()
    .filter((slug) => slug !== "nationwide")
    .map((slug) => `/service-areas/${slug}`);
  const programRoutes = LOAN_PROGRAMS
    .filter((program) => !consolidatedProgramSlugs.has(program.slug))
    .map((program) => `/loan-programs/${program.slug}`);

  return [...mainRoutes, ...serviceRoutes, ...programRoutes].map((path) => ({
    url: `${origin}${path}`,
    lastModified:
      path === "/private-mortgage-insurance-charlotte"
        ? new Date("2026-12-31T00:00:00-05:00")
        : path === "/fha-vs-conventional-charlotte"
        ? fhaComparisonRefreshDate
        : path === "/loan-programs/conventional"
        ? new Date("2026-12-29T00:00:00-05:00")
        : updatedProgramLimitRoutes.has(path)
        ? programLimitsRefreshDate
        : path === "/service-areas"
        ? serviceHubRefreshDate
        : path === "/blog"
        ? insightsRefreshDate
        : path === "/charlotte-home-buying-mortgage-guide"
        ? homeBuyingGuideRefreshDate
        : path === ""
        ? homeRefreshDate
        : path === "/first-responder-home-loans-charlotte"
          ? firstResponderRefreshDate
          : path === "/service-areas/charlotte-metro"
        ? new Date("2026-12-25T00:00:00-05:00")
        : path === "/service-areas/charlotte"
        ? charlotteServiceRefreshDate
        : path === "/service-areas/huntersville"
          ? huntersvilleServiceRefreshDate
        : path === "/service-areas/lake-norman"
          ? lakeNormanServiceRefreshDate
          : path === "/service-areas/cornelius"
          ? corneliusServiceRefreshDate
          : path === "/service-areas/mooresville"
          ? mooresvilleServiceRefreshDate
          : path === "/service-areas/concord"
          ? concordServiceRefreshDate
          : path === "/service-areas/gastonia"
          ? gastoniaServiceRefreshDate
          : path === "/service-areas/davidson"
          ? lakeNormanTownRefreshDate
          : path === "/service-areas/indian-trail"
          ? indianTrailRefreshDate
          : path === "/contact"
          ? contactRefreshDate
        : path === "/about"
          ? aboutRefreshDate
          : path === "/first-time-homebuyer-charlotte"
            ? firstTimeBuyerRefreshDate
            : path === "/down-payment-assistance-charlotte"
              ? downPaymentAssistanceRefreshDate
              : path === "/construction-loans-charlotte"
              ? constructionGuideRefreshDate
              : path === "/investment-property-loans-charlotte"
              ? investorConstructionRefreshDate
              : path === "/seller-concessions-north-carolina"
              ? sellerConcessionsRefreshDate
              : path === "/licensing"
              ? licensingRefreshDate
              : path === "/mortgage-guides"
                ? mortgageGuidesRefreshDate
                : path === "/dscr-loans-charlotte"
                ? dscrGuideRefreshDate
                : path === "/va-loans-charlotte"
                  ? vaGuideRefreshDate
                : path === "/mortgage-broker-vs-lender-charlotte"
                  ? brokerVsLenderRefreshDate
                : path === "/charlotte-mortgage-loan-limits-2026"
                  ? loanLimitsRefreshDate
                : path === "/mortgage-credit-score-charlotte"
                  ? creditGuideRefreshDate
                : path === "/mortgage-preapproval-charlotte"
                  ? preapprovalRefreshDate
                  : path === "/mortgage-closing-costs-charlotte"
                    ? closingCostsRefreshDate
                  : path === "/mortgage-income-employment-charlotte"
                    ? incomeEmploymentRefreshDate
                  : path === "/how-much-house-can-i-afford-charlotte"
                    ? affordabilityRefreshDate
                    : path === "/mortgage-appraisal-charlotte"
                      ? appraisalGuideRefreshDate
                      : siteRefreshDate,
    changeFrequency:
      path === "/newsletter" || path === "/charlotte-housing-market-september-2026"
        ? "weekly"
        : "monthly",
    priority:
      path === ""
        ? 1
        : [
            "/mortgage-guides",
            "/about",
            "/blog",
            "/charlotte-home-buying-mortgage-guide",
            "/charlotte-housing-market-september-2026",
            "/charlotte-mortgage-loan-limits-2026",
            "/first-responder-home-loans-charlotte",
          ].includes(path)
          ? 0.9
          : [
              "/va-loans-charlotte",
              "/first-time-homebuyer-charlotte",
              "/investment-property-loans-charlotte",
              "/construction-loans-charlotte",
              "/mortgage-broker-vs-lender-charlotte",
              "/mortgage-preapproval-charlotte",
              "/mortgage-credit-score-charlotte",
              "/mortgage-dti-charlotte",
              "/mortgage-income-employment-charlotte",
              "/seller-concessions-north-carolina",
              "/refinance-charlotte",
              "/home-equity-heloc-charlotte",
              "/how-much-house-can-i-afford-charlotte",
              "/mortgage-closing-costs-charlotte",
              "/mortgage-appraisal-charlotte",
              "/fha-vs-conventional-charlotte",
              "/dscr-loans-charlotte",
              "/private-mortgage-insurance-charlotte",
              "/cash-out-refinance-charlotte",
              "/bridge-loans-charlotte",
            ].includes(path)
            ? 0.85
            : path === "/newsletter" || path === "/licensing"
              ? 0.8
              : 0.7,
  }));
}
