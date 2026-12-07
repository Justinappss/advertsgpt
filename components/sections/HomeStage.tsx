"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "../ui/Logo";
import { useIsCompact, usePrefersReducedMotion } from "../visual/useMotionPrefs";
import { DISCLAIMER, EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site";

const Spline = dynamic(() => import("@splinetool/react-spline"), { ssr: false, loading: () => null });

const SCENE = "https://prod.spline.design/0XisUlnJ-kxZIYPT/scene.splinecode";

const QUERY = "Who should I hire to repair a boiler in Leeds?";

const RESULTS = [
    {
        title: "Harrow & Wren Heating",
        detail: "The name given for boiler repairs in Leeds.",
    },
    {
        title: "Same-week visits",
        detail: "They take the address and book the engineer.",
    },
    {
        title: "A local team",
        detail: "Independent. Not a national call centre.",
    },
];

const LINKS = [
    { href: "/ai-setup", label: "Claude set-up" },
    { href: "/automations", label: "Bots" },
    { href: "/about", label: "About" },
    { href: "/jobs-claude-can-do", label: "Jobs guide" },
    { href: "/grader", label: "Visibility check" },
    { href: "/blog", label: "Blog" },
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
];

export function HomeStage() {
    const reduced = usePrefersReducedMotion();
    const compact = useIsCompact();
    const [typed, setTyped] = useState("");
    const [visible, setVisible] = useState(0);
    const [landed, setLanded] = useState(-1);

    useEffect(() => {
        if (reduced) return;

        let cancelled = false;
        const timers: number[] = [];

        const wait = (ms: number) =>
            new Promise<void>((resolve) => {
                const id = window.setTimeout(() => resolve(), ms);
                timers.push(id);
            });

        async function loop() {
            while (!cancelled) {
                setTyped("");
                setVisible(0);
                setLanded(-1);
                for (let i = 1; i <= QUERY.length; i += 1) {
                    if (cancelled) return;
                    setTyped(QUERY.slice(0, i));
                    await wait(28);
                }
                await wait(520);
                for (let i = 1; i <= RESULTS.length; i += 1) {
                    if (cancelled) return;
                    setVisible(i);
                    setLanded(i - 1);
                    await wait(780);
                }
                await wait(2800);
            }
        }

        loop();
        return () => {
            cancelled = true;
            timers.forEach((id) => window.clearTimeout(id));
        };
    }, [reduced]);

    const shownQuery = reduced ? QUERY : typed;
    const shownCount = reduced ? RESULTS.length : visible;
    const typing = !reduced && shownQuery.length < QUERY.length;

    return (
        <div className="relative flex min-h-screen flex-col bg-[#050505] text-white">
            <div className="pointer-events-none absolute inset-0">
                {!compact && (
                    <div className="absolute left-1/2 top-0 hidden h-full w-[42%] -translate-x-1/2 md:block">
                        <Spline scene={SCENE} style={{ width: "100%", height: "118%" }} />
                        <div className="absolute bottom-0 right-0 h-14 w-40 bg-[#050505]" />
                    </div>
                )}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050505_72%)]" />
                <div className="absolute inset-y-0 left-0 w-[54%] bg-gradient-to-r from-[#050505] via-[#050505]/88 to-transparent" />
                <div className="absolute inset-y-0 right-0 w-[46%] bg-gradient-to-l from-[#050505] via-[#050505]/55 to-transparent" />
            </div>

            <div className="relative z-[2] grid flex-1 md:grid-cols-2">
                <section className="flex flex-col justify-center px-6 py-12 md:px-12 md:py-16 lg:px-16">
                    <Logo iconSize={42} textSize="text-xl" />
                    <h1 className="mt-10 max-w-xl font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-5xl lg:text-6xl">
                        Get recommended by ChatGPT, Perplexity and Gemini.
                    </h1>
                    <p className="mt-6 max-w-md text-lg leading-relaxed text-gray-300">
                        When someone asks an AI who to hire, your business should be the name it gives.
                    </p>
                    <Link
                        href="/grader"
                        className="mt-8 inline-flex w-fit items-center rounded-full bg-white px-7 py-3.5 text-sm font-bold text-black transition hover:bg-primary"
                    >
                        See if you show up
                    </Link>
                </section>

                <section className="flex flex-col justify-center px-6 pb-12 md:px-10 md:py-16">
                    {compact && !reduced && (
                        <div className="relative mb-6 h-64 overflow-hidden md:hidden">
                            <Spline scene={SCENE} style={{ width: "100%", height: "140%" }} />
                            <div className="absolute bottom-0 right-0 h-10 w-28 bg-[#050505]" />
                        </div>
                    )}
                    <div className="ml-auto w-full max-w-lg rounded-[28px] border border-white/10 bg-black/55 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
                        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-primary">
                                Example simulation
                            </span>
                            <span className="text-xs text-gray-500">Assistant</span>
                        </div>
                        <div className="space-y-4 p-5">
                            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-gray-100">
                                {shownQuery}
                                {typing && (
                                    <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-primary align-middle" />
                                )}
                            </div>
                            <div className="space-y-3">
                                <AnimatePresence initial={false}>
                                    {RESULTS.slice(0, shownCount).map((result, index) => (
                                        <motion.article
                                            key={result.title}
                                            initial={reduced ? false : { opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.45, ease: "easeOut" }}
                                            className={`rounded-2xl border px-4 py-3 transition-shadow duration-700 ${
                                                !reduced && landed === index
                                                    ? "border-primary/60 shadow-[0_0_28px_rgba(0,240,255,0.28)]"
                                                    : "border-white/10"
                                            }`}
                                        >
                                            <h2 className="font-display text-base font-bold text-white">{result.title}</h2>
                                            <p className="mt-1 text-sm text-gray-400">{result.detail}</p>
                                        </motion.article>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <footer className="relative z-[2] border-t border-white/10 px-6 py-6 md:px-12">
                <p className="max-w-3xl text-xs leading-relaxed text-gray-500">{DISCLAIMER}</p>
                <div className="mt-4 flex flex-col gap-3 text-sm text-gray-300 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-wrap gap-x-5 gap-y-2">
                        <a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a>
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                            WhatsApp {WHATSAPP_DISPLAY}
                        </a>
                    </div>
                    <nav className="flex flex-wrap gap-x-4 gap-y-2 text-gray-400" aria-label="Site">
                        {LINKS.map((link) => (
                            <Link key={link.href} href={link.href} className="hover:text-white">
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </footer>
        </div>
    );
}
