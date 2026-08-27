import { site, contact } from "@/lib/site";
import id from "@/locales/id.json";
import { serviceIds } from "@/lib/data";

/**
 * JSON-LD describing KRAMA to search engines.
 *
 * Every field below is drawn from data the site already publishes — the same
 * `lib/site.ts` the Contact screen reads, and the same service names shown on
 * the Services screen. Nothing here is asserted that a visitor could not
 * already read on the page.
 *
 * Deliberately absent:
 *   sameAs      KRAMA has no official public profiles to point at
 *   foundingDate, numberOfEmployees, aggregateRating, priceRange, awards
 *               none of it is known, so none of it is claimed
 *
 * Indonesian is used for the service names because it is the site's canonical
 * locale, the same choice the page metadata already makes.
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${site.url}/#organization`,
    name: site.name,
    alternateName: site.descriptor,
    url: site.url,
    description: site.description,
    // Added in Phase 5A, when a real mark finally existed. Absolute, because
    // a crawler reading this JSON has no page to resolve a relative path
    // against. 512x512 is the square Google asks for.
    logo: `${site.url}/brand/krama-icon-512.png`,
    telephone: `+${contact.phoneIntl}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.street,
      addressLocality: contact.city,
      addressRegion: id.contact.region,
      addressCountry: "ID",
    },
    /*
     * Both, and in this order. Samarinda is where KRAMA sits and where its
     * local-search pages compete; Indonesia is the honest outer bound, since
     * the work does not require meeting in person. Naming only the country
     * would waste the specificity; naming only the city would claim a limit
     * that is not true.
     */
    areaServed: [
      { "@type": "City", name: contact.city },
      { "@type": "Country", name: contact.country },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: id.services.title,
      itemListElement: serviceIds.map((key) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: id.services.items[key].title,
          description: id.services.items[key].summary,
        },
      })),
    },
  };
}

/**
 * A landing page's `Service`, tied back to the Organization above by `@id`
 * rather than repeating the company's details on every page.
 *
 * `areaServed` is the city here, not the country: these pages exist to answer
 * a Samarinda search, and that is the claim they make.
 *
 * No `offers`, no `priceRange`: KRAMA quotes per scope, and inventing a
 * number to satisfy an optional property would be a lie a crawler repeats.
 */
export function serviceJsonLd({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}${path}#service`,
    name,
    description,
    serviceType,
    url: `${site.url}${path}`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "City", name: contact.city },
  };
}

/**
 * The trail shown above a landing page's headline, repeated for crawlers.
 *
 * Only ever emitted alongside the visible breadcrumb it describes — schema
 * that claims a hierarchy the page does not show is the kind of mismatch
 * Google penalises rather than rewards.
 */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${site.url}${crumb.path === "/" ? "" : crumb.path}`,
    })),
  };
}
