export interface TradeGuide {
    slug: string;
    trade: string;
    intro: string;
    jobs: string[];
}

export const TRADE_GUIDES: TradeGuide[] = [
    {
        slug: "plumbers",
        trade: "Plumbers",
        intro: "Jobs a plumber can hand to Claude after a set-up. You still check the price and the safety advice before it goes to a customer.",
        jobs: [
            "Turn site notes into a clear quote",
            "Write the text back to a missed call",
            "Explain a repair in plain English",
            "List typical parts for a job you describe",
            "Draft the invoice email once the job is done",
            "Rewrite a Google review reply in your tone",
        ],
    },
    {
        slug: "estate-agents",
        trade: "Estate agents",
        intro: "Jobs an agency can hand to Claude. You still approve anything a buyer or seller will read.",
        jobs: [
            "Draft a property description from the features you list",
            "Summarise a viewing into notes for the vendor",
            "Write a first reply to a portal enquiry",
            "Turn a chain update into a short email for each side",
            "Prepare questions to ask a buyer before a second viewing",
            "Rewrite a brochure paragraph so it is easier to read",
        ],
    },
    {
        slug: "dentists",
        trade: "Dentists",
        intro: "Jobs a practice can hand to Claude. Clinical decisions stay with the clinician. Do not paste patient medical records into a chat.",
        jobs: [
            "Draft a reminder for a routine check-up",
            "Explain a treatment in everyday words for a patient letter",
            "Turn reception notes into a clear appointment message",
            "Write a reply to a question about opening hours or new patients",
            "Draft a staff note on how the team should use Claude",
            "Prepare a short FAQ for the practice website",
        ],
    },
    {
        slug: "salons",
        trade: "Salons",
        intro: "Jobs a salon can hand to Claude. You still confirm the diary before a message goes out.",
        jobs: [
            "Write a message offering a cancelled appointment to the waitlist",
            "Draft aftercare instructions for a treatment you name",
            "Reply to an Instagram enquiry about price and timing",
            "Turn a colour formula note into a client record summary",
            "Write a birthday or rebooking reminder",
            "Rewrite the services page so it is easy to skim",
        ],
    },
    {
        slug: "accountants",
        trade: "Accountants",
        intro: "Jobs a small practice can hand to Claude. You still sign off the numbers. Do not paste a full client file into a chat unless you have decided that is safe.",
        jobs: [
            "Draft a chasing email for a missing receipt",
            "Turn a client's questions into a checklist for the preparer",
            "Explain a tax deadline in plain English",
            "Summarise a meeting into actions",
            "Rewrite a proposal for bookkeeping or year-end accounts",
            "Draft the first reply to a new enquiry",
        ],
    },
    {
        slug: "cafes",
        trade: "Cafés",
        intro: "Jobs a café can hand to Claude. You still confirm the booking and the price.",
        jobs: [
            "Reply to a catering enquiry with questions you still need",
            "Draft the day's specials from what is in the kitchen",
            "Write a supplier email about a missing delivery",
            "Turn a party booking into a short checklist",
            "Reply to a review",
            "Rewrite a job advert for weekend staff",
        ],
    },
];

export function guideAsText() {
    const lines = [
        "Jobs Claude can do for your trade",
        "A free list from AdvertsGPT",
        "",
        "AdvertsGPT is an independent agency, not affiliated with Anthropic. Claude is a trademark of Anthropic. Clients buy their own Claude plan.",
        "",
        "These are jobs you can hand to Claude. A person still checks the message before it is sent.",
        "",
    ];
    for (const guide of TRADE_GUIDES) {
        lines.push(guide.trade.toUpperCase());
        lines.push(guide.intro);
        for (const job of guide.jobs) lines.push(`- ${job}`);
        lines.push("");
    }
    lines.push("Want this set up for your business? Email hello@advertsgpt.com");
    lines.push("Fixed price, agreed in writing. We do not bill by the hour.");
    return lines.join("\n");
}
