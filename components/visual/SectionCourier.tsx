"use client";

import { motion } from "framer-motion";
import { BotGlyph } from "./BotGlyph";
import { usePrefersReducedMotion } from "./useMotionPrefs";

export function SectionCourier({
    message,
    children,
}: {
    message: string;
    children: React.ReactNode;
}) {
    const reduced = usePrefersReducedMotion();

    return (
        <div className="relative">
            {!reduced && (
                <motion.div
                    className="pointer-events-none absolute left-4 top-3 z-20 flex items-end gap-2 md:left-8"
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: [0, 1, 1, 0], x: [-24, 0, 0, 0] }}
                    viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                    transition={{ duration: 4.2, times: [0, 0.12, 0.72, 1], ease: "easeOut" }}
                >
                    <BotGlyph hue="cyan" className="h-11 w-10" />
                    <span className="mb-5 max-w-[200px] rounded-2xl rounded-bl-sm border border-primary/30 bg-[#05070d]/90 px-3 py-2 text-xs text-white shadow-[0_0_24px_rgba(0,240,255,0.15)]">
                        {message}
                    </span>
                </motion.div>
            )}
            {children}
        </div>
    );
}
