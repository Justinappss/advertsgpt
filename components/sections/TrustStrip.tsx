import { DISCLAIMER, TRUST_LINE } from "@/lib/site";

export function TrustStrip() {
    return (
        <section className="relative z-[5] border-y border-white/10 bg-[#070910] px-6 py-8" aria-label="Training">
            <div className="container mx-auto max-w-4xl text-center">
                <p className="font-display text-lg font-semibold text-white md:text-2xl">{TRUST_LINE}</p>
                <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-gray-400">{DISCLAIMER}</p>
            </div>
        </section>
    );
}
