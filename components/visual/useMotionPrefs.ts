"use client";

import { useSyncExternalStore } from "react";

function subscribeMedia(query: string, onChange: () => void) {
    const media = window.matchMedia(query);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
}

function useMediaQuery(query: string, serverSnapshot: boolean) {
    return useSyncExternalStore(
        (onChange) => subscribeMedia(query, onChange),
        () => window.matchMedia(query).matches,
        () => serverSnapshot
    );
}

/** Server snapshot is false so the first paint matches HTML, then the client corrects. */
export function usePrefersReducedMotion() {
    return useMediaQuery("(prefers-reduced-motion: reduce)", false);
}

/**
 * Server snapshot is true so heavy WebGL is not rendered during SSR or hydration.
 * Desktop clients switch this to false after hydration.
 */
export function useIsCompact() {
    return useMediaQuery("(max-width: 767px)", true);
}
