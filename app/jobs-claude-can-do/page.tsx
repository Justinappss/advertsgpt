import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { InnerHero } from "@/components/layout/InnerHero";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { JobsGuide } from "@/components/sections/JobsGuide";

export const metadata: Metadata = {
    title: "Jobs Claude can do for your trade | AdvertsGPT",
    description:
        "A free AdvertsGPT list of jobs Claude can do for plumbers, estate agents, dentists, salons, accountants, and cafés.",
    alternates: { canonical: "https://advertsgpt.com/jobs-claude-can-do" },
    openGraph: {
        title: "Jobs Claude can do for your trade | AdvertsGPT",
        description: "A free plain-English list by trade, from AdvertsGPT.",
        url: "https://advertsgpt.com/jobs-claude-can-do",
        siteName: "AdvertsGPT",
    },
};

export default function JobsGuidePage() {
    return (
        <PageShell>
            <InnerHero kicker="Free guide" title="Jobs Claude can do for your trade">
                <p>
                    A plain list. A person at your business still checks anything before it is sent to a customer.
                    The list is on this page. Leave an email if you want it on the same contact list as the visibility grader.
                </p>
            </InnerHero>
            <JobsGuide />
            <section className="px-6 pb-20">
                <div className="container mx-auto max-w-3xl">
                    <Disclaimer />
                </div>
            </section>
        </PageShell>
    );
}
