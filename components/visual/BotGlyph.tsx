"use client";

export type BotHue = "cyan" | "violet" | "amber";

const HUES: Record<BotHue, { body: string; visor: string; glow: string }> = {
    cyan: { body: "#0e7490", visor: "#a5f3fc", glow: "#00F0FF" },
    violet: { body: "#5b21b6", visor: "#ddd6fe", glow: "#c4b5fd" },
    amber: { body: "#b45309", visor: "#fde68a", glow: "#fbbf24" },
};

interface BotGlyphProps {
    hue?: BotHue;
    className?: string;
}

/** Original AdvertsGPT bot. Not a vendor logo. */
export function BotGlyph({ hue = "cyan", className }: BotGlyphProps) {
    const tone = HUES[hue];
    return (
        <svg viewBox="0 0 64 80" className={className} aria-hidden="true">
            <line x1="32" y1="12" x2="32" y2="4" stroke={tone.glow} strokeWidth="2" strokeLinecap="round" />
            <circle cx="32" cy="3.5" r="2.4" fill={tone.glow} />
            <rect x="16" y="12" width="32" height="24" rx="10" fill={tone.body} />
            <rect x="22" y="18" width="20" height="9" rx="4.5" fill="#041018" />
            <circle cx="28" cy="22.5" r="1.7" fill={tone.visor} />
            <circle cx="36" cy="22.5" r="1.7" fill={tone.visor} />
            <rect x="18" y="38" width="28" height="22" rx="9" fill={tone.body} />
            <rect x="24" y="46" width="16" height="3" rx="1.5" fill={tone.glow} opacity="0.85" />
            <rect x="6" y="42" width="10" height="6" rx="3" fill={tone.body} />
            <rect x="48" y="42" width="10" height="6" rx="3" fill={tone.body} />
            <ellipse cx="32" cy="68" rx="7" ry="3.2" fill={tone.glow} opacity="0.55" />
            <ellipse cx="32" cy="74" rx="3.5" ry="2" fill={tone.glow} opacity="0.35" />
        </svg>
    );
}
