"use client";

import { BotGlyph, type BotHue } from "./BotGlyph";
import { usePrefersReducedMotion } from "./useMotionPrefs";

const ORBIT: { hue: BotHue; angle: number }[] = [
    { hue: "cyan", angle: 18 },
    { hue: "violet", angle: 110 },
    { hue: "amber", angle: 200 },
    { hue: "cyan", angle: 290 },
];

export function OrbitRing({ radius = 132 }: { radius?: number }) {
    const reduced = usePrefersReducedMotion();

    return (
        <div className="relative h-full w-full" aria-hidden="true">
            <div className={`absolute inset-0 ${reduced ? "" : "motion-safe-spin"}`}>
                {ORBIT.map((bot) => (
                    <div
                        key={bot.angle}
                        className="absolute left-1/2 top-1/2 h-12 w-12 -ml-6 -mt-6"
                        style={{ transform: `rotate(${bot.angle}deg) translateY(-${radius}px)` }}
                    >
                        <div
                            className={reduced ? "" : "motion-safe-counter"}
                            style={{
                                ["--orbit-angle" as string]: `${-bot.angle}deg`,
                                transform: reduced ? `rotate(${-bot.angle}deg)` : undefined,
                            }}
                        >
                            <BotGlyph hue={bot.hue} className="h-12 w-12 drop-shadow-[0_0_12px_rgba(0,240,255,0.45)]" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

/** Lighter 3D centrepiece used until the Spline robot is ready, and on mobile. */
export function RobotStage({ compact = false }: { compact?: boolean }) {
    const reduced = usePrefersReducedMotion();
    const size = compact ? "h-56 w-56" : "h-80 w-80";

    return (
        <div className={`relative ${size}`} aria-hidden="true">
            <div className="absolute inset-6 rounded-full bg-primary/15 blur-3xl" />
            <OrbitRing radius={compact ? 92 : 140} />

            <div className={`absolute left-1/2 top-1/2 ${reduced ? "-translate-x-1/2 -translate-y-1/2" : "motion-safe-float"}`}>
                <div className="relative h-40 w-32 [transform:rotateX(12deg)_rotateY(-18deg)] [transform-style:preserve-3d]">
                    <div className="absolute inset-x-4 top-0 h-16 rounded-2xl border border-cyan-200/30 bg-gradient-to-br from-cyan-400/80 to-sky-700 shadow-[0_0_30px_rgba(0,240,255,0.35)]">
                        <div className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 -translate-y-full bg-cyan-200" />
                        <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-[18px] rounded-full bg-cyan-200 shadow-[0_0_10px_#00F0FF]" />
                        <div className="absolute inset-x-3 top-5 h-5 rounded-md bg-[#041018]">
                            <span className="absolute left-3 top-1.5 h-2 w-2 rounded-full bg-cyan-100" />
                            <span className="absolute right-3 top-1.5 h-2 w-2 rounded-full bg-cyan-100" />
                        </div>
                    </div>
                    <div className="absolute inset-x-2 top-14 h-24 rounded-3xl border border-white/15 bg-gradient-to-b from-[#123] to-[#071018] shadow-[0_20px_40px_rgba(0,0,0,0.45)]">
                        <div className="mx-auto mt-6 h-2 w-14 rounded-full bg-primary/80" />
                        <div className="mx-auto mt-3 h-2 w-10 rounded-full bg-secondary/70" />
                    </div>
                    <div className="absolute -left-3 top-16 h-4 w-6 rounded-full bg-cyan-700" />
                    <div className="absolute -right-3 top-16 h-4 w-6 rounded-full bg-cyan-700" />
                </div>
            </div>
        </div>
    );
}
