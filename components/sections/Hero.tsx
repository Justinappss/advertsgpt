"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";
import { DesktopSpline } from "../visual/DesktopSpline";
import { OrbitRing, RobotStage } from "../visual/RobotStage";
import { PRICE_LINE, WHATSAPP_URL } from "@/lib/site";

const SCENE = "https://prod.spline.design/0XisUlnJ-kxZIYPT/scene.splinecode";

export function Hero() {
    const [splineReady, setSplineReady] = useState(false);

    return (
        <section className="relative overflow-hidden bg-[#050505] pt-28 pb-4 md:min-h-[640px]">
            <div className="absolute inset-0 z-[1] hidden md:block">
                <DesktopSpline
                    scene={SCENE}
                    onLoad={() => setSplineReady(true)}
                    style={{ width: "100%", height: "112%" }}
                />
                <div className="absolute bottom-0 right-0 z-[2] h-16 w-48 bg-[#050505]" />
            </div>

            <div className="pointer-events-none absolute inset-0 z-[2] hidden md:block">
                <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/72 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] to-transparent" />
                <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050505] to-transparent" />
            </div>

            {!splineReady && (
                <div className="pointer-events-none absolute inset-0 z-[3] hidden items-center justify-end pr-[8%] md:flex">
                    <RobotStage />
                </div>
            )}
            {splineReady && (
                <div className="pointer-events-none absolute inset-0 z-[3] hidden items-center justify-end pr-[4%] md:flex">
                    <div className="h-[460px] w-[460px]">
                        <OrbitRing radius={190} />
                    </div>
                </div>
            )}

            <div className="container relative z-[5] mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55 }}
                    className="max-w-xl space-y-6"
                >
                    <p className="inline-flex items-center rounded-full border border-white/15 bg-black/50 px-4 py-2 text-xs font-mono tracking-wider text-gray-200 backdrop-blur-md">
                        For UK small businesses
                    </p>
                    <h1 className="font-display text-4xl font-bold leading-[1.05] text-white md:text-6xl">
                        Claude, set up for your business.
                    </h1>
                    <p className="text-lg leading-relaxed text-gray-200 md:text-xl">
                        We set Claude up on the tools you already use, and show your staff how to use it.
                        <span className="mt-2 block font-medium text-white">{PRICE_LINE} No hourly billing.</span>
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/ai-setup">
                            <Button variant="glow" size="lg" icon={<ArrowRight className="h-5 w-5" />}>
                                See the Claude set-up
                            </Button>
                        </Link>
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="lg" className="border-white/15 bg-white/5 backdrop-blur-md">
                                WhatsApp us
                            </Button>
                        </a>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
