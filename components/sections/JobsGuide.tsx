"use client";

import { useState } from "react";
import { TRADE_GUIDES, guideAsText } from "@/lib/jobs-guide";
import { EMAIL } from "@/lib/site";

export function JobsGuide() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
    const [message, setMessage] = useState("");

    async function onSubmit(event: React.FormEvent) {
        event.preventDefault();
        setStatus("sending");
        setMessage("");
        try {
            const response = await fetch("/api/add-member", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });
            const data = await response.json().catch(() => ({}));
            if (!response.ok || data.success === false) {
                setStatus("error");
                setMessage(`We could not save that email just now. The list is on this page, and you can email ${EMAIL}.`);
                return;
            }
            setStatus("sent");
            setMessage("Saved. The list is below, and you can download a copy.");
        } catch {
            setStatus("error");
            setMessage(`We could not save that email just now. The list is on this page, and you can email ${EMAIL}.`);
        }
    }

    function download() {
        const blob = new Blob([guideAsText()], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "jobs-claude-can-do.txt";
        link.click();
        URL.revokeObjectURL(url);
    }

    return (
        <>
            <section className="px-6 py-6">
                <div className="container mx-auto max-w-3xl rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
                    <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
                        <label className="sr-only" htmlFor="guide-email">Email</label>
                        <input
                            id="guide-email"
                            type="email"
                            required
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="you@yourbusiness.co.uk"
                            className="flex-1 rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-primary/50"
                        />
                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="rounded-xl bg-primary px-5 py-3 text-sm font-bold text-black disabled:opacity-60"
                        >
                            {status === "sending" ? "Saving…" : "Email me the list"}
                        </button>
                        <button type="button" onClick={download} className="rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white">
                            Download
                        </button>
                    </form>
                    {message && <p className="mt-3 text-sm text-gray-300">{message}</p>}
                    <p className="mt-3 text-xs text-gray-500">
                        We use the contact capture already on this site. We do not add another email service for this form.
                    </p>
                </div>
            </section>

            <section className="px-6 py-8">
                <div className="container mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
                    {TRADE_GUIDES.map((guide) => (
                        <article key={guide.slug} id={guide.slug} className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
                            <h2 className="font-display text-2xl font-bold text-white">{guide.trade}</h2>
                            <p className="mt-2 text-sm text-gray-400">{guide.intro}</p>
                            <ul className="mt-4 space-y-2 text-sm text-gray-200">
                                {guide.jobs.map((job) => (
                                    <li key={job} className="border-t border-white/5 pt-2">{job}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </section>
        </>
    );
}
