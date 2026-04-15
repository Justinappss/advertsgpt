import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "AdvertiseGPT — Free AI Visibility Audit";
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
                    flexDirection: "row",
                    alignItems: "stretch",
                    fontFamily: "sans-serif",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* ── Background glows ── */}
                <div style={{
                    position: "absolute", top: -120, right: -80,
                    width: 560, height: 560, borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(0,240,255,0.12) 0%, transparent 65%)",
                }} />
                <div style={{
                    position: "absolute", bottom: -100, left: 200,
                    width: 400, height: 400, borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(112,0,255,0.1) 0%, transparent 65%)",
                }} />

                {/* ── LEFT COLUMN — copy ── */}
                <div style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "64px 56px",
                    position: "relative",
                    zIndex: 1,
                }}>
                    {/* Brand */}
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 36 }}>
                        <div style={{
                            width: 36, height: 36,
                            background: "rgba(0,240,255,0.12)",
                            border: "1px solid rgba(0,240,255,0.25)",
                            borderRadius: 10,
                            display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                            <span style={{ color: "#00f0ff", fontSize: 18, fontWeight: 900 }}>A</span>
                        </div>
                        <span style={{ fontSize: 18, fontWeight: 800, color: "white", letterSpacing: "-0.3px" }}>
                            Adverts<span style={{ color: "#00f0ff" }}>GPT</span>
                        </span>
                    </div>

                    {/* Main headline */}
                    <div style={{ display: "flex", flexDirection: "column", marginBottom: 24 }}>
                        <span style={{ fontSize: 58, fontWeight: 900, color: "#ffffff", lineHeight: 1.08, letterSpacing: "-2px" }}>
                            When customers ask
                        </span>
                        <span style={{ fontSize: 58, fontWeight: 900, color: "#ffffff", lineHeight: 1.08, letterSpacing: "-2px" }}>
                            AI about your industry,
                        </span>
                        <span style={{
                            fontSize: 58, fontWeight: 900, lineHeight: 1.08, letterSpacing: "-2px",
                            background: "linear-gradient(90deg, #00f0ff 0%, #7000ff 100%)",
                            WebkitBackgroundClip: "text",
                            color: "transparent",
                        }}>
                            do they find you?
                        </span>
                    </div>

                    {/* Subtext */}
                    <p style={{ fontSize: 20, color: "#9ca3af", lineHeight: 1.5, margin: 0, marginBottom: 40, maxWidth: 480 }}>
                        Free AI visibility audit — see your score across ChatGPT, Perplexity, Gemini &amp; Claude in 60 seconds.
                    </p>

                    {/* CTA pill */}
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        background: "linear-gradient(90deg, rgba(0,240,255,0.15), rgba(112,0,255,0.15))",
                        border: "1px solid rgba(0,240,255,0.3)",
                        borderRadius: 999,
                        padding: "12px 24px",
                        width: "fit-content",
                    }}>
                        <span style={{ color: "#00f0ff", fontSize: 15, fontWeight: 700, letterSpacing: "0.05em" }}>
                            advertsgpt.com — Free, no signup
                        </span>
                    </div>
                </div>

                {/* ── RIGHT COLUMN — mock score card ── */}
                <div style={{
                    width: 340,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: "48px 32px",
                    borderLeft: "1px solid rgba(255,255,255,0.06)",
                    background: "rgba(255,255,255,0.02)",
                    position: "relative",
                    zIndex: 1,
                    gap: 16,
                }}>
                    {/* Score heading */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 8 }}>
                        <span style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.15em", textTransform: "uppercase" }}>Your AI Visibility Score</span>
                    </div>

                    {/* Big score number */}
                    <div style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        background: "rgba(0,240,255,0.06)",
                        border: "1px solid rgba(0,240,255,0.15)",
                        borderRadius: 20,
                        padding: "24px 32px",
                        width: "100%",
                        marginBottom: 12,
                    }}>
                        <span style={{ fontSize: 80, fontWeight: 900, color: "#00f0ff", lineHeight: 1, letterSpacing: "-3px" }}>?</span>
                        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 8 }}>out of 100</span>
                    </div>

                    {/* Platform rows */}
                    {[
                        { name: "ChatGPT", color: "#10b981" },
                        { name: "Perplexity", color: "#a855f7" },
                        { name: "Gemini", color: "#3b82f6" },
                        { name: "Claude", color: "#f59e0b" },
                    ].map((p) => (
                        <div key={p.name} style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            width: "100%",
                            padding: "10px 14px",
                            background: "rgba(255,255,255,0.03)",
                            border: "1px solid rgba(255,255,255,0.06)",
                            borderRadius: 10,
                        }}>
                            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>{p.name}</span>
                            <div style={{
                                width: 8, height: 8, borderRadius: "50%",
                                background: p.color,
                                boxShadow: `0 0 6px ${p.color}`,
                            }} />
                        </div>
                    ))}

                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", textAlign: "center", marginTop: 4 }}>
                        Run free at advertsgpt.com
                    </span>
                </div>
            </div>
        ),
        { ...size }
    );
}
