import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutTeaser() {
    return (
        <section className="relative bg-[#050505] px-6 py-20">
            <div className="container mx-auto grid max-w-6xl gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
                <div>
                    <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-primary">Founder</p>
                    <h2 className="mt-3 font-display text-4xl font-bold text-white">Justin Pirrie</h2>
                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-300">
                        Justin has a UK and South Africa background in sales, business development, and digital businesses,
                        including Flippa marketplace experience. He now helps small businesses set up AI.
                    </p>
                </div>
                <Link href="/about" className="inline-flex items-center gap-2 font-semibold text-primary">
                    About Justin <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
        </section>
    );
}
