import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function LeadMagnetBanner() {
    return (
        <section className="relative bg-[#050505] px-6 pb-8">
            <div className="container mx-auto max-w-6xl">
                <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/10 bg-gradient-to-br from-primary/10 to-secondary/10 p-8 md:flex-row md:items-center">
                    <div>
                        <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-primary">Free guide</p>
                        <h2 className="mt-2 font-display text-3xl font-bold text-white">Jobs Claude can do for your trade</h2>
                        <p className="mt-2 max-w-xl text-gray-300">
                            A plain list for plumbers, estate agents, dentists, salons, accountants, and cafés.
                        </p>
                    </div>
                    <Link
                        href="/jobs-claude-can-do"
                        className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-black"
                    >
                        Open the guide <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
