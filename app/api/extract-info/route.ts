import { NextRequest, NextResponse } from "next/server";
import * as cheerio from "cheerio";

interface ExtractedInfo {
    companyName: string;
    geography: string;
    productsServices: string;
    industry: string;
}

export async function POST(request: NextRequest) {
    try {
        const { domain } = await request.json();

        if (!domain) {
            return NextResponse.json({ error: "Domain is required" }, { status: 400 });
        }

        // Normalize URL
        const url = domain.startsWith("http") ? domain : `https://${domain}`;
        let html = "";

        try {
            const response = await fetch(url, {
                headers: {
                    "User-Agent": "Mozilla/5.0 (compatible; AdvertiseGPT-Bot/1.0)",
                    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
                },
                redirect: "follow",
            });
            html = await response.text();
        } catch (fetchError) {
            console.error("Fetch error, using fallback info:", fetchError);
            const domainName = domain.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0];
            const companyName = domainName.split(".")[0].charAt(0).toUpperCase() + domainName.split(".")[0].slice(1);

            return NextResponse.json({
                companyName,
                geography: "Global",
                productsServices: "Digital Services",
                industry: "Technology",
                fallback: true
            });
        }

        // Parse HTML
        const $ = cheerio.load(html);

        // Extract company information using multiple strategies
        const extractedInfo = await extractCompanyInfo($, html, url);

        return NextResponse.json(extractedInfo);
    } catch (error) {
        console.error("Extraction error:", error);
        return NextResponse.json({
            error: "Failed to extract information from the website"
        }, { status: 500 });
    }
}

async function extractCompanyInfo($: cheerio.CheerioAPI, html: string, url: string): Promise<ExtractedInfo> {
    // Extract Company Name
    let companyName = "";

    // Try og:site_name
    companyName = $('meta[property="og:site_name"]').attr("content") || "";

    // Try title tag
    if (!companyName) {
        const title = $("title").text().trim();
        companyName = title.split("|")[0].split("-")[0].trim();
    }

    // Try JSON-LD Organization schema
    if (!companyName) {
        $('script[type="application/ld+json"]').each((_, el) => {
            try {
                const jsonLd = JSON.parse($(el).html() || "");
                if (jsonLd["@type"] === "Organization" && jsonLd.name) {
                    companyName = jsonLd.name;
                }
            } catch (e) {
                // Skip invalid JSON
            }
        });
    }

    // Fallback to domain name
    if (!companyName) {
        const domain = new URL(url).hostname.replace("www.", "");
        companyName = domain.split(".")[0].charAt(0).toUpperCase() + domain.split(".")[0].slice(1);
    }

    // Extract Geography
    let geography = "Global";

    // Check for country-specific TLDs
    const tld = new URL(url).hostname.split(".").pop();
    const tldMap: Record<string, string> = {
        "co.za": "South Africa",
        "co.uk": "United Kingdom",
        "com.au": "Australia",
        "ca": "Canada",
        "de": "Germany",
        "fr": "France",
        "it": "Italy",
        "es": "Spain",
        "nl": "Netherlands",
        "be": "Belgium",
        "ch": "Switzerland",
        "at": "Austria",
        "se": "Sweden",
        "no": "Norway",
        "dk": "Denmark",
        "fi": "Finland",
        "ie": "Ireland",
        "nz": "New Zealand",
        "sg": "Singapore",
        "hk": "Hong Kong",
        "in": "India",
        "jp": "Japan",
        "cn": "China",
        "kr": "South Korea",
        "br": "Brazil",
        "mx": "Mexico",
        "ar": "Argentina",
    };

    if (tld && tldMap[tld]) {
        geography = tldMap[tld];
    }

    // Check JSON-LD for address
    if (geography === "Global") {
        $('script[type="application/ld+json"]').each((_, el) => {
            try {
                const jsonLd = JSON.parse($(el).html() || "");
                if (jsonLd.address?.addressCountry) {
                    geography = jsonLd.address.addressCountry;
                }
                if (jsonLd.location?.address?.addressCountry) {
                    geography = jsonLd.location.address.addressCountry;
                }
            } catch (e) {
                // Skip invalid JSON
            }
        });
    }

    // Check for common location patterns in text
    if (geography === "Global") {
        const countries = [
            "United States", "USA", "United Kingdom", "UK", "Canada", "Australia",
            "South Africa", "Germany", "France", "Spain", "Italy", "Netherlands",
            "India", "Japan", "China", "Brazil", "Mexico", "Singapore"
        ];

        const bodyText = $("body").text().toLowerCase();
        for (const country of countries) {
            if (bodyText.includes(country.toLowerCase()) ||
                bodyText.includes(`based in ${country.toLowerCase()}`) ||
                bodyText.includes(`located in ${country.toLowerCase()}`)) {
                geography = country;
                break;
            }
        }
    }

    // Extract Products/Services
    let productsServices = "";

    // Try meta description
    const metaDesc = $('meta[name="description"]').attr("content") ||
        $('meta[property="og:description"]').attr("content") || "";

    // Try to find service/product keywords
    const h1Text = $("h1").first().text().trim();
    const h2Texts = $("h2").slice(0, 3).map((_, el) => $(el).text().trim()).get().join(" ");

    // Combine texts for analysis
    const combinedText = [metaDesc, h1Text, h2Texts].filter(Boolean).join(" ");

    // Extract key phrases that sound like services/products
    const serviceKeywords = [
        "solutions", "services", "products", "platform", "software", "tools",
        "consulting", "agency", "marketing", "development", "design", "analytics",
        "automation", "AI", "machine learning", "data", "cloud", "SaaS", "ecommerce"
    ];

    const foundServices: string[] = [];
    serviceKeywords.forEach(keyword => {
        if (combinedText.toLowerCase().includes(keyword)) {
            foundServices.push(keyword);
        }
    });

    if (foundServices.length > 0) {
        productsServices = foundServices.slice(0, 3).join(", ");
    } else {
        // Fallback to a generic extraction from meta description
        productsServices = metaDesc.split(".")[0] || "Digital services";
    }

    // Extract Industry
    let industry = "Technology"; // Default fallback

    const industries: Record<string, string[]> = {
        "Healthcare": ["health", "medical", "hospital", "clinic", "doctor", "patient", "pharma"],
        "Finance": ["finance", "bank", "investment", "trading", "insurance", "fintech", "payment"],
        "E-commerce": ["shop", "store", "ecommerce", "retail", "products", "buy", "cart"],
        "Real Estate": ["real estate", "property", "homes", "housing", "realtor", "mortgage"],
        "Marketing & Advertising": ["marketing", "advertising", "agency", "branding", "creative", "media"],
        "Education": ["education", "learning", "school", "university", "course", "training", "teach"],
        "Food & Beverage": ["food", "restaurant", "cafe", "beverage", "dining", "catering", "menu"],
        "Automotive": ["car", "automotive", "vehicle", "auto", "dealer", "mechanic"],
        "Travel & Hospitality": ["travel", "hotel", "tourism", "vacation", "booking", "hospitality"],
        "Legal Services": ["law", "legal", "attorney", "lawyer", "court", "litigation"],
        "Manufacturing": ["manufacturing", "factory", "production", "industrial", "supply"],
        "SaaS": ["saas", "software", "app", "platform", "cloud", "subscription"],
        "Consulting": ["consulting", "advisory", "strategy", "consulting services"],
        "Media & Entertainment": ["media", "entertainment", "news", "music", "video", "streaming"],
        "Technology": ["technology", "tech", "software", "digital", "IT", "innovation", "AI"],
    };

    const fullText = ($("body").text() + " " + metaDesc).toLowerCase();

    let maxMatches = 0;
    for (const [industryName, keywords] of Object.entries(industries)) {
        let matches = 0;
        keywords.forEach(keyword => {
            if (fullText.includes(keyword)) {
                matches++;
            }
        });
        if (matches > maxMatches) {
            maxMatches = matches;
            industry = industryName;
        }
    }

    return {
        companyName: companyName || "Unknown Company",
        geography,
        productsServices: productsServices || "Various services",
        industry,
    };
}
