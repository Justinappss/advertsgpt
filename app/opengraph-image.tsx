import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "AdvertiseGPT — Rank on ChatGPT, Perplexity & Gemini";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: "#050505",
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    justifyContent: "center",
                    padding: "80px",
                    fontFamily: "sans-serif",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* Background glow top right */}
                <div
                    style={{
                        position: "absolute",
                        top: -100,
                        right: -100,
                        width: 500,
                        height: 500,
                        borderRadius: "50%",
                        background: "radial-gradient(circle, rgba(0,240,255,0.15) 0%, transparent 70%)",
                    }}
                />
                {/* Background glow bottom left */}
                <div
                    style={{
                        position: "absolute",
                        bottom: -100,
                        left: -100,
                        width: 500,
                        height: 500,
                        borderRadius: "50%",
                        background: "radial-gradient(circle, rgba(112,0,255,0.12) 0%, transparent 70%)",
                    }}
                />

                {/* Badge */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        background: "rgba(0,240,255,0.1)",
                        border: "1px solid rgba(0,240,255,0.3)",
                        borderRadius: 100,
                        padding: "8px 20px",
                        marginBottom: 32,
                    }}
                >
                    <span style={{ color: "#00f0ff", fontSize: 14, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>
                        GEO &amp; AEO Agency
                    </span>
                </div>

                {/* Headline */}
                <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 32 }}>
                    <span style={{ fontSize: 72, fontWeight: 900, color: "#ffffff", lineHeight: 1.1, letterSpacing: "-2px" }}>
                        Get Your Brand Cited
                    </span>
                    <span
                        style={{
                            fontSize: 72,
                            fontWeight: 900,
                            lineHeight: 1.1,
                            letterSpacing: "-2px",
                            background: "linear-gradient(90deg, #00f0ff, #7000ff)",
                            WebkitBackgroundClip: "text",
                            color: "transparent",
                        }}
                    >
                        by Every AI Platform.
                    </span>
                </div>

                {/* Subtext */}
                <p style={{ fontSize: 24, color: "#9ca3af", maxWidth: 700, lineHeight: 1.5, margin: 0, marginBottom: 48 }}>
                    Free AI Visibility Audit — see exactly how ChatGPT, Perplexity, Gemini &amp; Claude perceive your brand in minutes.
                </p>

                {/* Platform pills */}
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    {["ChatGPT", "Perplexity", "Gemini", "Claude", "Grok"].map((p) => (
                        <div
                            key={p}
                            style={{
                                background: "rgba(255,255,255,0.05)",
                                border: "1px solid rgba(255,255,255,0.1)",
                                borderRadius: 12,
                                padding: "10px 20px",
                                color: "#d1d5db",
                                fontSize: 16,
                                fontWeight: 600,
                            }}
                        >
                            {p}
                        </div>
                    ))}
                </div>

                {/* Brand mark bottom right */}
                <div
                    style={{
                        position: "absolute",
                        bottom: 48,
                        right: 80,
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                    }}
                >
                    <span style={{ fontSize: 28, fontWeight: 900, color: "#ffffff", letterSpacing: "-0.5px" }}>
                        Advertise<span style={{ color: "#00f0ff" }}>GPT</span>
                    </span>
                </div>
            </div>
        ),
        { ...size }
    );
}
