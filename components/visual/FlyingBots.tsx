"use client";

import { motion } from "framer-motion";
import { BUBBLE_LINES } from "@/lib/site";
import { BotGlyph, type BotHue } from "./BotGlyph";
import { useIsCompact, usePrefersReducedMotion } from "./useMotionPrefs";

const SLOTS: { className: string; hue: BotHue; line: number; delay: number }[] = [
    { className: "top-[68%] right-1 md:top-[22%]", hue: "cyan", line: 0, delay: 0.2 },
    { className: "top-[48%] right-1 hidden md:block", hue: "violet", line: 2, delay: 1.6 },
    { className: "bottom-36 right-1 hidden md:block", hue: "amber", line: 4, delay: 3.1 },
];

export function FlyingBots() {
    const reduced = usePrefersReducedMotion();
    const compact = useIsCompact();
    const slots = compact ? SLOTS.slice(0, 1) : SLOTS;

    return (
        <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
            {slots.map((slot) => (
                <motion.div
                    key={slot.className}
                    className={`absolute ${slot.className}`}
                    animate={reduced ? undefined : { y: [0, -16, 0], x: [0, 10, 0] }}
                    transition={
                        reduced
                            ? undefined
                            : { duration: 8, repeat: Infinity, ease: "easeInOut", delay: slot.delay }
                    }
                >
                    <div className="relative">
                        <motion.div
                            className="absolute bottom-[78%] right-12 w-max max-w-[200px] rounded-2xl rounded-br-md border border-white/15 bg-black/80 px-3 py-2 text-[12px] leading-snug text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md"
                            initial={false}
                            animate={reduced ? { opacity: 0.9 } : { opacity: [0, 1, 1, 0] }}
                            transition={
                                reduced
                                    ? undefined
                                    : {
                                          duration: 7.5,
                                          repeat: Infinity,
                                          delay: slot.delay,
                                          times: [0, 0.12, 0.62, 0.86],
                                          ease: "easeInOut",
                                      }
                            }
                        >
                            {BUBBLE_LINES[(slot.line + (compact ? 1 : 0)) % BUBBLE_LINES.length]}
                        </motion.div>
                        <BotGlyph
                            hue={slot.hue}
                            className="h-14 w-12 drop-shadow-[0_8px_16px_rgba(0,240,255,0.25)]"
                        />
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
