export const BRAND = "AdvertsGPT";
export const EMAIL = "hello@advertsgpt.com";
export const WHATSAPP_DISPLAY = "+44 7475 278140";
export const WHATSAPP_NUMBER = "447475278140";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi AdvertsGPT, I'd like a fixed price, agreed in writing, for help setting up AI in my business."
)}`;
export const LINKEDIN_URL = "https://www.linkedin.com/company/advertsgpt";
export const FOUNDER_LINKEDIN = "https://www.linkedin.com/in/justin-pirrie/";

/** Anthropic's own public course. We link to it. We do not host it. */
export const FLUENCY_COURSE_URL =
    "https://academy.claude.com/courses/ai-fluency-for-small-businesses";

export const TRUST_LINE = "Trained in Anthropic's AI Fluency for Small Business";

export const DISCLAIMER =
    "AdvertsGPT is an independent agency, not affiliated with Anthropic. Claude is a trademark of Anthropic. Clients buy their own Claude plan.";

export const PRICE_LINE = "Fixed price, agreed in writing.";

export function quoteMailto(subject: string) {
    const body = `Hi AdvertsGPT,\n\nI'd like a written fixed price for: ${subject}.\n\nBusiness name:\nTrade:\nWhat you want done:\n`;
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export type PackageId = "starter" | "standard" | "premium" | "care";

export interface PackageOffer {
    id: PackageId;
    name: string;
    price: string;
    label: string;
    benefit: string;
    scope: string[];
    afterBuildOnly?: boolean;
}

export const PACKAGES: PackageOffer[] = [
    {
        id: "starter",
        name: "Starter",
        price: "£300–£500",
        label: "A small, finished job",
        benefit: "One clear outcome, written down before we start.",
        scope: [
            "A written scope and a single fixed price inside this band",
            "Claude set up for one or two everyday jobs, or one simple bot",
            "A short session with the person who will use it",
            "You buy your own Claude plan. We do not resell it",
        ],
    },
    {
        id: "standard",
        name: "Standard",
        price: "£1,200–£1,500",
        label: "One workflow, installed",
        benefit: "One way of working, connected and handed over.",
        scope: [
            "One workflow only. A second workflow is a new fixed price",
            "Connected to the tools you already use",
            "Staff shown how to run it without us in the room",
            "The price is agreed in writing before any work starts",
        ],
    },
    {
        id: "premium",
        name: "Premium",
        price: "£2,000–£4,500",
        label: "Several workflows, one scope",
        benefit: "A fuller install, still one agreed price.",
        scope: [
            "More than one workflow, listed in the written scope",
            "Tool connections and staff training included in that scope",
            "The figure inside this band is fixed before we start",
            "No hourly billing, and no open-ended project",
        ],
    },
    {
        id: "care",
        name: "Monthly care",
        price: "£150–£250/month",
        label: "Only after a build",
        benefit: "A small fee to keep a finished install running.",
        afterBuildOnly: true,
        scope: [
            "Sold only after a Starter, Standard, or Premium build",
            "We check the install, fix what has broken, and send a short note",
            "Not required to buy a build. You can stop it",
            "From £150 to £250 a month, agreed in writing",
        ],
    },
];

export interface Pillar {
    id: string;
    label: string;
    benefit: string;
    note: string;
    href: string;
    cta: string;
}

export const PILLARS: Pillar[] = [
    {
        id: "setup",
        label: "Claude for Business set-up",
        benefit: "Your team can use Claude on the work they already do.",
        note: "Where most businesses start.",
        href: "/ai-setup",
        cta: "See the set-up",
    },
    {
        id: "geo",
        label: "GEO & SEO",
        benefit: "Get found on Google and in AI answers.",
        note: "An add-on, once the set-up is in place.",
        href: "/#score",
        cta: "Check if you show up",
    },
    {
        id: "bots",
        label: "AI bot automations",
        benefit: "A bot answers, follows up, and logs the job.",
        note: "Named bots for UK trades. Same fixed prices.",
        href: "/automations",
        cta: "See the bots",
    },
];

export const BUBBLE_LINES = [
    "I will send that message for you",
    "I will complete that for you",
    "Email sent",
    "Invoice chased",
    "Lead logged",
    "Payroll updated",
];

export interface TradeBot {
    name: string;
    trade: string;
    kind: string;
    promise: string;
    does: string[];
    rung: PackageId;
}

export const TRADE_BOTS: TradeBot[] = [
    {
        name: "Tillnote",
        trade: "Café",
        kind: "Customer-service bot",
        promise: "Answers catering questions and writes the booking down.",
        does: [
            "Replies to messages about hours, cakes, and group bookings",
            "Logs the name, date, and headcount",
            "Sends you the booking to confirm",
        ],
        rung: "starter",
    },
    {
        name: "Tapline",
        trade: "Plumber",
        kind: "Voice agent",
        promise: "Takes the job while you are under the sink.",
        does: [
            "Answers the missed call",
            "Takes the address, the fault, and when they need you",
            "Texts that job to you",
        ],
        rung: "standard",
    },
    {
        name: "Keydesk",
        trade: "Estate agent",
        kind: "Lead-capture bot",
        promise: "Takes the enquiry and offers a viewing time.",
        does: [
            "Asks budget, area, and whether they are buying or letting",
            "Offers times from the diary you connect",
            "Logs the lead with a name and number",
        ],
        rung: "standard",
    },
    {
        name: "Chairbook",
        trade: "Salon",
        kind: "Workflow bot",
        promise: "Fills a cancellation and confirms who is coming.",
        does: [
            "Messages the waitlist when a chair frees up",
            "Confirms the booking",
            "Updates the diary you already use",
        ],
        rung: "standard",
    },
    {
        name: "Smileline",
        trade: "Dentist",
        kind: "Customer-service bot",
        promise: "Handles routine appointment questions and reminders.",
        does: [
            "Answers questions about check-ups and opening hours",
            "Books or moves a routine appointment",
            "Sends the reminder the day before",
        ],
        rung: "premium",
    },
];

export function packageById(id: PackageId) {
    return PACKAGES.find((item) => item.id === id)!;
}
