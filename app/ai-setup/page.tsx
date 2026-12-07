import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { InnerHero } from "@/components/layout/InnerHero";
import { Packages } from "@/components/sections/Packages";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { SectionCourier } from "@/components/visual/SectionCourier";
import { FLUENCY_COURSE_URL, PRICE_LINE } from "@/lib/site";

export const metadata: Metadata = {
    title: "Claude for Business set-up | AdvertsGPT",
    description:
        "AdvertsGPT sets up Claude for UK small businesses: workflows, connections to the tools you already use, and staff training. Fixed price, agreed in writing.",
    alternates: { canonical: "https://advertsgpt.com/ai-setup" },
    openGraph: {
        title: "Claude for Business set-up | AdvertsGPT",
        description: "Workflows, tool connections, and staff training. Fixed price, agreed in writing.",
        url: "https://advertsgpt.com/ai-setup",
        siteName: "AdvertsGPT",
    },
};

const COVERS = [
    {
        title: "Workflows",
        text: "We pick the jobs Claude should do for you, such as quotes, replies, and follow-ups, and write the steps down.",
    },
    {
        title: "Connecting your tools",
        text: "We connect Claude to the inbox, diary, or other tools you already pay for, where that tool allows it.",
    },
    {
        title: "Staff training",
        text: "The people who will use it sit with us. They leave knowing what to type, what to check, and what not to paste in.",
    },
];

export default function AISetupPage() {
    return (
        <PageShell>
            <InnerHero kicker="Claude for Business set-up" title="Claude, ready for the work you already do.">
                <p>
                    A set-up is not a lecture and not a software subscription. We agree the jobs, connect what you use,
                    and show your staff. {PRICE_LINE}
                </p>
            </InnerHero>

            <SectionCourier message="I will complete that for you">
                <section className="px-6 py-12">
                    <div className="container mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
                        {COVERS.map((item) => (
                            <article key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-primary/30">
                                <h2 className="font-display text-2xl font-bold text-white">{item.title}</h2>
                                <p className="mt-3 text-sm leading-relaxed text-gray-300">{item.text}</p>
                            </article>
                        ))}
                    </div>
                </section>
            </SectionCourier>

            <section className="px-6 py-8">
                <div className="container mx-auto max-w-3xl rounded-[28px] border border-white/10 bg-white/[0.03] p-8">
                    <h2 className="font-display text-2xl font-bold text-white">A free course from Anthropic</h2>
                    <p className="mt-3 text-gray-300">
                        Anthropic publishes a free course called AI Fluency for small businesses. It is theirs. We do not host it,
                        and completing it is not a qualification from us.
                    </p>
                    <a
                        href={FLUENCY_COURSE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex text-primary underline decoration-primary/40 underline-offset-4"
                    >
                        Open Anthropic&apos;s AI Fluency course
                    </a>
                    <p className="mt-4 text-xs text-gray-500">
                        Leaves advertsgpt.com. The course page is on academy.claude.com.
                    </p>
                </div>
            </section>

            <TrustStrip />

            <SectionCourier message="Email sent">
                <Packages
                    heading="What the set-up costs"
                    intro="The band depends on how many workflows are in the written scope. You agree the figure before we start."
                />
            </SectionCourier>

            <section className="px-6 pb-20">
                <div className="container mx-auto max-w-3xl space-y-4">
                    <Disclaimer />
                    <p className="text-sm text-gray-500">
                        GEO and SEO, getting found on Google and in AI answers, is an add-on. You can{" "}
                        <Link href="/#score" className="text-primary hover:underline">run the free visibility check</Link>{" "}
                        or <Link href="/automations" className="text-primary hover:underline">look at trade bots</Link>.
                    </p>
                </div>
            </section>
        </PageShell>
    );
}
