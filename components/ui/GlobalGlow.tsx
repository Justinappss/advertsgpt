"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function GlobalGlow() {
    const [isMounted, setIsMounted] = useState(false);
    
    // Default off-screen so no flash occurs before mouse move
    const cursorX = useMotionValue(-1000);
    const cursorY = useMotionValue(-1000);

    // Smooth physics to make it flow like a spotlight
    const springConfig = { damping: 40, stiffness: 200, mass: 0.5 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        setIsMounted(true);
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };
        window.addEventListener("mousemove", moveCursor);
        return () => window.removeEventListener("mousemove", moveCursor);
    }, []);

    // Prevent hydration errors by only rendering on client
    if (!isMounted) return null;

    return (
        <motion.div
            className="pointer-events-none fixed top-0 left-0 w-[600px] h-[600px] blur-[120px] z-[1] mix-blend-screen"
            style={{
                x: cursorXSpring,
                y: cursorYSpring,
                translateX: "-50%", // Centers the div on the exact cursor point
                translateY: "-50%",
                background: "radial-gradient(circle, rgba(0, 240, 255, 0.12) 0%, rgba(139, 92, 246, 0.05) 45%, transparent 70%)"
            }}
        />
    );
}
