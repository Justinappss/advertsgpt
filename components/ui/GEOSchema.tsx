"use client";

import Script from "next/script";

export function GEOSchema() {
    const orgSchema = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "name": "AdvertsGPT",
        "url": "https://advertsgpt.com",
        "logo": "https://advertsgpt.com/images/logo-icon.png",
        "description": "Independent UK consultancy that sets up Claude for small businesses, offers GEO and SEO as an add-on, and installs trade-specific bots. Fixed prices in GBP, agreed in writing. Not affiliated with Anthropic.",
        "email": "hello@advertsgpt.com",
        "areaServed": { "@type": "Country", "name": "United Kingdom" },
        "founder": { "@type": "Person", "name": "Justin Pirrie" },
        "contactPoint": {
            "@type": "ContactPoint",
            "email": "hello@advertsgpt.com",
            "telephone": "+44-7475-278140",
            "contactType": "customer service",
            "availableLanguage": "English"
        },
        "sameAs": [
            "https://advertsgpt.com",
            "https://www.linkedin.com/company/advertsgpt"
        ]
    };

    const offers = [
        { name: "Starter", min: 300, max: 500, unit: undefined },
        { name: "Standard one-workflow install", min: 1200, max: 1500, unit: undefined },
        { name: "Premium", min: 2000, max: 4500, unit: undefined },
        { name: "Monthly care after a build", min: 150, max: 250, unit: "MON" },
    ];

    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Claude set-up, GEO and SEO, and AI bot automations",
        "serviceType": "AI consultancy for small businesses",
        "provider": { "@type": "Organization", "name": "AdvertsGPT", "url": "https://advertsgpt.com" },
        "areaServed": { "@type": "Country", "name": "United Kingdom" },
        "description": "Fixed-price packages. Monthly care is sold only after a build. Clients buy their own Claude plan.",
        "offers": offers.map((offer) => ({
            "@type": "Offer",
            "name": offer.name,
            "priceCurrency": "GBP",
            "priceSpecification": {
                "@type": "PriceSpecification",
                "minPrice": offer.min,
                "maxPrice": offer.max,
                "priceCurrency": "GBP",
                ...(offer.unit ? { unitText: offer.unit } : {}),
            },
        })),
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why not hourly?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "AdvertsGPT agrees the job and the price in writing before work starts. We do not bill by the hour."
                }
            },
            {
                "@type": "Question",
                "name": "Do I need a retainer?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "No. Monthly care, from £150 to £250 a month, is optional and sold only after a build."
                }
            },
            {
                "@type": "Question",
                "name": "Is this from Anthropic?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "No. AdvertsGPT is an independent agency, not affiliated with Anthropic. Claude is a trademark of Anthropic. Clients buy their own Claude plan."
                }
            }
        ]
    };

    return (
        <>
            <Script id="org-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
            <Script id="service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
            <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        </>
    );
}
