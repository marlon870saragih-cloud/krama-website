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
 *   logo        no logo asset exists; the wordmark is type, and the gunungan
 *               and stage artwork are not an organisation mark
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
    telephone: `+${contact.phoneIntl}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.street,
      addressLocality: contact.city,
      addressRegion: id.contact.region,
      addressCountry: "ID",
    },
    areaServed: {
      "@type": "Country",
      name: contact.country,
    },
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
