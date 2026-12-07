"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { clsx } from "clsx";
import { EMAIL } from "@/lib/site";

const FAQS = [
    {
        question: "Why not hourly?",
        answer: "An hourly rate makes the bill depend on how long the work takes, and that is hard to predict before you start. We agree the job and the price in writing first. You know the cost before we begin. We do not bill by the hour.",
    },
    {
        question: "Do I need a retainer?",
        answer: "No. Monthly care is optional, and we only sell it after a build is finished. It is a small fee, from £150 to £250 a month, to keep that install running. You can buy a Starter, Standard, or Premium package on its own.",
    },
    {
        question: "Is this from Anthropic?",
        answer: "No. AdvertsGPT is an independent agency, not affiliated with Anthropic. Claude is a trademark of Anthropic. You buy your own Claude plan. We set it up, connect your tools, and train your staff. Linking to Anthropic's free public course does not mean Anthropic endorses us.",
    },
    {
        question: "What does a Claude set-up include?",
        answer: "The written scope says exactly what you get. Typically that is Claude ready for real jobs, connections to tools you already use, and a session with the people who will use it. The price sits in the Starter, Standard, or Premium band depending on how much is in that scope.",
    },
    {
        question: "What is the visibility grader?",
        answer: "It is a free check on this site. You enter your business and we look at whether AI answers mention you. It is an add-on to the set-up work, not a promise that you will rank first anywhere.",
    },
    {
        question: "How do I start?",
        answer: `Email ${EMAIL} or message us on WhatsApp. Tell us your trade and what you want done. We reply with a scope and a fixed price. Nothing starts until you agree that in writing.`,
    },
];

export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="relative bg-[#07090e] px-6 py-24">
            <div className="container mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                    <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary">Questions</p>
                    <h2 className="mt-4 font-display text-4xl font-bold text-white md:text-5xl">Before you ask for a price</h2>
                    <p className="mt-4 text-gray-400">
                        The short version: a written scope, a fixed price in pounds, and no retainer unless you want care after the build.
                    </p>
                </div>
                <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03]">
                    {FAQS.map((faq, index) => {
                        const open = openIndex === index;
                        return (
                            <div key={faq.question} className="border-b border-white/5 last:border-0">
                                <button
                                    onClick={() => setOpenIndex(open ? null : index)}
                                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                                    aria-expanded={open}
                                >
                                    <span className={clsx("font-display text-lg font-bold", open ? "text-primary" : "text-white")}>
                                        {faq.question}
                                    </span>
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-gray-300">
                                        {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                                    </span>
                                </button>
                                <AnimatePresence>
                                    {open && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="px-6 pb-6 text-sm leading-relaxed text-gray-300">{faq.answer}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
