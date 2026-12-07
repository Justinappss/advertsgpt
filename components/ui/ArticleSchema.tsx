import Script from "next/script";

interface ArticleSchemaProps {
    headline: string;
    description: string;
    url: string;
    datePublished: string;
    dateModified: string;
    faqs?: { question: string; answer: string }[];
}

export function ArticleSchema({ headline, description, url, datePublished, dateModified, faqs }: ArticleSchemaProps) {
    const authorSchema = {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Justin Pirrie",
        "jobTitle": "Founder & CEO",
        "worksFor": { "@type": "Organization", "name": "AdvertiseGPT", "url": "https://advertsgpt.com" },
        "url": "https://advertsgpt.com",
        "sameAs": ["https://www.linkedin.com/in/justin-pirrie/", "https://www.linkedin.com/company/advertsgpt", "https://advertsgpt.com"]
    };

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": headline,
        "description": description,
        "url": url,
        "datePublished": datePublished,
        "dateModified": dateModified,
        "author": {
            "@type": "Person",
            "name": "Justin Pirrie",
            "url": "https://advertsgpt.com"
        },
        "publisher": {
            "@type": "Organization",
            "name": "AdvertiseGPT",
            "url": "https://advertsgpt.com",
            "logo": {
                "@type": "ImageObject",
                "url": "https://advertsgpt.com/images/logo-icon.png"
            }
        },
        "image": "https://advertsgpt.com/opengraph-image",
        "mainEntityOfPage": { "@type": "WebPage", "@id": url }
    };

    const faqSchema = faqs && faqs.length > 0 ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(({ question, answer }) => ({
            "@type": "Question",
            "name": question,
            "acceptedAnswer": { "@type": "Answer", "text": answer }
        }))
    } : null;

    return (
        <>
            <Script id="author-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(authorSchema) }} />
            <Script id="article-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            {faqSchema && <Script id="article-faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
        </>
    );
}
