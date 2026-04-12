"use client";

import Script from "next/script";

export function GEOSchema() {
    const orgSchema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "AdvertiseGPT",
        "url": "https://advertsgpt.com",
        "logo": "https://advertsgpt.com/images/logo-icon.png",
        "description": "The world's #1 Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) agency. We help brands secure citations in ChatGPT, Perplexity, Gemini, and Claude.",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Dubai",
            "addressCountry": "AE"
        },
        "contactPoint": {
            "@type": "ContactPoint",
            "email": "hello@advertsgpt.com",
            "contactType": "customer service",
            "availableLanguage": "English"
        },
        "sameAs": [
            "https://advertsgpt.com",
            "https://www.linkedin.com/company/advertsgpt",
            "https://www.crunchbase.com/organization/advertisegpt",
            "https://twitter.com/advertsgpt"
        ],
        "foundingDate": "2026",
        "areaServed": "Worldwide",
        "knowsAbout": [
            "Generative Engine Optimization",
            "Answer Engine Optimization",
            "AI Search Visibility",
            "LLM Citation Building",
            "ChatGPT SEO",
            "Perplexity Optimization",
            "Google Gemini Optimization",
            "Brand AI Mentions",
            "Knowledge Graph Optimization"
        ]
    };

    const websiteSchema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "AdvertiseGPT",
        "url": "https://advertsgpt.com",
        "description": "GEO & AEO agency helping brands rank on ChatGPT, Perplexity, Gemini, and Claude.",
        "potentialAction": {
            "@type": "SearchAction",
            "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://advertsgpt.com/?q={search_term_string}"
            },
            "query-input": "required name=search_term_string"
        }
    };

    const softwareSchema = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "AdvertiseGPT AI Visibility Grader",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web",
        "url": "https://advertsgpt.com/#score",
        "description": "Free AI Visibility Audit tool that analyzes your brand's presence across ChatGPT, Perplexity, Gemini, and Claude. Get your AI visibility score in minutes.",
        "offers": [
            {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD",
                "name": "Free AI Visibility Audit"
            },
            {
                "@type": "Offer",
                "price": "59",
                "priceCurrency": "USD",
                "billingIncrement": "month",
                "name": "Starter Plan — AI Visibility Tracking"
            },
            {
                "@type": "Offer",
                "price": "189",
                "priceCurrency": "USD",
                "billingIncrement": "month",
                "name": "Pro Plan — Full GEO Optimization Suite"
            },
            {
                "@type": "Offer",
                "price": "499",
                "priceCurrency": "USD",
                "billingIncrement": "month",
                "name": "Business Plan — Enterprise AI Visibility"
            }
        ],
        "provider": {
            "@type": "Organization",
            "name": "AdvertiseGPT"
        }
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "What is Generative Engine Optimization (GEO)?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Generative Engine Optimization (GEO) is the practice of optimizing your brand so AI engines like ChatGPT, Perplexity, and Gemini cite and recommend you when people ask relevant questions. Unlike traditional SEO which targets Google rankings, GEO targets AI-generated answers."
                }
            },
            {
                "@type": "Question",
                "name": "What is Answer Engine Optimization (AEO)?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Answer Engine Optimization (AEO) is the practice of optimizing content so it is retrieved and cited by generative AI engines like ChatGPT, Perplexity, and Gemini. It is critical as conversational AI search replaces traditional search results."
                }
            },
            {
                "@type": "Question",
                "name": "What does AdvertiseGPT do?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "AdvertiseGPT tracks how often AI chatbots like ChatGPT, Perplexity, Gemini, Claude, and others mention your brand. We show you if your business appears when people ask AI questions about your industry, and provide actionable strategies to get mentioned more often in AI answers."
                }
            },
            {
                "@type": "Question",
                "name": "How does the free AI Visibility Audit work?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Our free AI Visibility Audit analyzes your brand across 4 major AI platforms — ChatGPT, Claude, Perplexity, and Google Gemini. It maps how your brand shows up in real AI conversations, provides a visibility score per platform, and uncovers exactly why some brands get featured and others don't. Takes under 5 minutes."
                }
            },
            {
                "@type": "Question",
                "name": "What is the difference between SEO and GEO?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "SEO gets you to the top of Google search results. GEO (Generative Engine Optimization) gets AI assistants to mention your brand when people ask conversational questions. Both matter, but most businesses are falling behind on the AI side — and that's where AdvertiseGPT leads."
                }
            },
            {
                "@type": "Question",
                "name": "How quickly will I see results from GEO optimization?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You'll see your current AI visibility status immediately with our free audit. Most clients start seeing measurable improvements in AI mentions within 6-8 weeks of implementing the action plan, though this varies based on your industry and starting visibility score."
                }
            },
            {
                "@type": "Question",
                "name": "Which AI platforms does AdvertiseGPT optimize for?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "AdvertiseGPT optimizes your brand's visibility across ChatGPT (GPT-4), Claude (Anthropic), Perplexity, Google Gemini, Grok, DeepSeek, Copilot, Meta AI, Mistral, and more — covering all 10 major AI search platforms."
                }
            }
        ]
    };

    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": "Generative Engine Optimization (GEO) & Answer Engine Optimization (AEO)",
        "name": "AI Search Visibility & GEO Services",
        "provider": {
            "@type": "Organization",
            "name": "AdvertiseGPT"
        },
        "description": "Professional GEO and AEO services including AI visibility audits, citation building across all major LLMs, AI-optimized content creation, knowledge graph optimization, and full done-for-you execution for ChatGPT, Perplexity, Gemini, and Claude.",
        "areaServed": "Worldwide",
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "GEO & AEO Services",
            "itemListElement": [
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Free AI Visibility Audit" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Prompt Intelligence Engine — 300+ AI Prompts Tracked" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Multi-Model Monitoring — 10 AI Platforms" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Citation Outreach & Link Building" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "LLM Context Optimization" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Knowledge Graph Optimization" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "90-Day AI Visibility Roadmap" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Fully Managed GEO Agency Service" } }
            ]
        }
    };

    return (
        <>
            <Script id="org-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
            <Script id="website-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
            <Script id="software-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
            <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <Script id="service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
        </>
    );
}
