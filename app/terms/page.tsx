import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Terms of Service | AdvertsGPT",
    description: "AdvertsGPT Terms of Service — the rules governing your use of our GEO and AEO platform.",
};

export default function TermsOfService() {
    return (
        <main className="min-h-screen bg-[#050505] text-white">
            <div className="container mx-auto px-6 max-w-3xl py-24">
                <div className="mb-12">
                    <Link href="/" className="text-primary text-sm hover:underline">← Back to AdvertsGPT</Link>
                </div>

                <h1 className="text-4xl font-display font-bold mb-4">Terms of Service</h1>
                <p className="text-gray-400 mb-12">Last updated: April 2026</p>

                <div className="prose prose-invert prose-gray max-w-none space-y-10 text-gray-300 leading-relaxed">

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">1. Acceptance of Terms</h2>
                        <p>By accessing or using AdvertsGPT (&quot;Service&quot;), you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use the Service. These terms apply to all visitors, users, and customers.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">2. Description of Service</h2>
                        <p>AdvertsGPT provides fixed-price consultancy for UK small businesses, including:</p>
                        <ul className="list-disc pl-6 space-y-2 mt-3">
                            <li>Claude set-up: workflows, connections to tools you already use, and staff training</li>
                            <li>GEO and SEO as an add-on, including a free AI visibility check</li>
                            <li>AI bot automations that we configure and can look after</li>
                            <li>An optional deeper visibility report (a one-off paid feature, currently £19.99)</li>
                        </ul>
                        <p className="mt-3">Package prices are in pounds and agreed in writing before work starts. We do not bill by the hour. Monthly care is sold only after a build. Clients buy their own Claude plan. AdvertsGPT is an independent agency, not affiliated with Anthropic. Claude is a trademark of Anthropic.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">3. Accounts and Payments</h2>
                        <p>Premium features require purchase through our payment processor (Whop). All payments are processed securely. Subscription fees are billed as described at time of purchase. Refunds are handled in accordance with our refund policy — contact <a href="mailto:hello@advertsgpt.com" className="text-primary hover:underline">hello@advertsgpt.com</a> within 14 days of purchase if you are unsatisfied.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">4. Third-party products</h2>
                        <p>The packages on this site are AdvertsGPT&apos;s own work. We do not sell them as a trial of someone else&apos;s software. The visibility check may call third-party AI services to produce an estimate. Those estimates are not a promise of ranking or revenue.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">5. Acceptable Use</h2>
                        <p>You agree not to:</p>
                        <ul className="list-disc pl-6 space-y-2 mt-3">
                            <li>Use the Service for any unlawful purpose</li>
                            <li>Attempt to reverse engineer, copy, or resell the Service or its outputs without permission</li>
                            <li>Submit false or misleading information in audits</li>
                            <li>Attempt to gain unauthorised access to our systems</li>
                            <li>Use the Service to generate misleading AI visibility reports about competitors</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">6. Results and Disclaimers</h2>
                        <p>AI visibility scores, competitor analyses, and recommendations provided by AdvertsGPT are generated using AI models and represent estimates based on available data. We do not guarantee specific rankings, citation counts, or revenue outcomes. Results vary based on industry, competition, content quality, and factors outside our control.</p>
                        <p className="mt-3">AI platforms (ChatGPT, Perplexity, Gemini, Claude) independently determine their outputs. We cannot guarantee that following our recommendations will result in your brand being cited or recommended by any specific AI platform.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">7. Intellectual Property</h2>
                        <p>All content, branding, software, and materials on the AdvertsGPT platform are owned by or licensed to AdvertsGPT AI. You may not reproduce, distribute, or create derivative works without written permission. Audit reports generated for your specific business are yours to use for your own marketing purposes.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">8. Limitation of Liability</h2>
                        <p>To the maximum extent permitted by law, AdvertsGPT shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the Service. Our total liability for any claim shall not exceed the amount you paid us in the 3 months preceding the claim.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">9. Termination</h2>
                        <p>We reserve the right to suspend or terminate access to the Service at our discretion, with or without notice, for violation of these terms or for any other reason. You may cancel your subscription at any time through your Whop account.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">10. Governing Law</h2>
                        <p>These terms are governed by the laws of the United Arab Emirates. Any disputes shall be resolved through good-faith negotiation first. If unresolved, disputes shall be subject to binding arbitration.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">11. Changes to Terms</h2>
                        <p>We may update these terms at any time. Material changes will be communicated via email. Continued use of the Service after changes constitutes acceptance of the revised terms.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">12. Contact</h2>
                        <p>Questions about these terms? Email <a href="mailto:hello@advertsgpt.com" className="text-primary hover:underline">hello@advertsgpt.com</a>.</p>
                    </section>
                </div>
            </div>
        </main>
    );
}
