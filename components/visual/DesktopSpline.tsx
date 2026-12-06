"use client";

import dynamic from "next/dynamic";
import { useIsCompact, usePrefersReducedMotion } from "./useMotionPrefs";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
    ssr: false,
    loading: () => null,
});

interface DesktopSplineProps {
    scene: string;
    style?: React.CSSProperties;
    className?: string;
    onLoad?: () => void;
}

/** Full Spline scene on desktop when motion is allowed. Mobile and reduced-motion get no WebGL scene. */
export function DesktopSpline({ scene, style, className, onLoad }: DesktopSplineProps) {
    const compact = useIsCompact();
    const reduced = usePrefersReducedMotion();

    if (compact || reduced) return null;

    return <Spline scene={scene} style={style} className={className} onLoad={onLoad} />;
}
