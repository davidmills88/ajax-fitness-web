import {
  formatStreetAddress,
  site,
} from "@/lib/site";
import { ptFaq } from "@/lib/ptFaq";
import { trainers } from "@/lib/trainers";

const gymId = `https://${site.domain}/#gym`;

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HealthClub",
    "@id": gymId,
    name: site.name,
    description: site.description,
    url: `https://${site.domain}`,
    telephone: site.phoneHref.replace("tel:", ""),
    email: site.email,
    image: `https://${site.domain}${placeholdersPath()}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: formatStreetAddress(),
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: site.hours.schema.opens,
        closes: site.hours.schema.closes,
      },
    ],
    priceRange: "$$",
    slogan: site.tagline,
    hasMap: site.address.mapsUrl,
    employee: trainers.map((trainer) => ({
      "@type": "Person",
      name: trainer.name,
      jobTitle: trainer.role,
      url: `https://${site.domain}/personal-training`,
      worksFor: {
        "@type": "HealthClub",
        name: site.name,
      },
    })),
  };
}

function placeholdersPath() {
  return "/images/hero.jpg";
}

export function personalTrainingJsonLd() {
  const url = `https://${site.domain}/personal-training`;
  const provider = { "@id": gymId };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Personal training in Aspen",
        serviceType: "Personal training",
        description:
          "One-to-one personal training with certified coaches at Ajax Fitness in Aspen, Colorado.",
        url,
        provider,
        areaServed: { "@type": "City", name: "Aspen, Colorado" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Ajax Fitness",
            item: `https://${site.domain}`,
          },
          { "@type": "ListItem", position: 2, name: "Personal training", item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: ptFaq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}
