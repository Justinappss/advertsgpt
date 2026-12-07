import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Privacy Policy | AdvertiseGPT",
    description: "AdvertiseGPT Privacy Policy — how we collect, use, and protect your data.",
};

export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen bg-[#050505] text-white">
            <div className="container mx-auto px-6 max-w-3xl py-24">
                <div className="mb-12">
                    <Link href="/" className="text-primary text-sm hover:underline">← Back to AdvertiseGPT</Link>
                </div>

                <h1 className="text-4xl font-display font-bold mb-4">Privacy Policy</h1>
                <p className="text-gray-400 mb-12">Last updated: April 2026</p>

                <div className="prose prose-invert prose-gray max-w-none space-y-10 text-gray-300 leading-relaxed">

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">1. Who We Are</h2>
                        <p>AdvertiseGPT (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is a Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) service operated by AdvertiseGPT AI. We help brands improve their visibility across AI platforms including ChatGPT, Perplexity, Gemini, and Claude. You can contact us at <a href="mailto:hello@advertsgpt.com" className="text-primary hover:underline">hello@advertsgpt.com</a>.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">2. Information We Collect</h2>
                        <p>We collect information you provide directly when using our services:</p>
                        <ul className="list-disc pl-6 space-y-2 mt-3">
                            <li><strong className="text-white">Business information:</strong> Company name, website URL, industry, geography, and products/services — used to run your AI visibility audit.</li>
                            <li><strong className="text-white">Contact information:</strong> Email address — used to deliver your audit report and communicate with you.</li>
                            <li><strong className="text-white">Payment information:</strong> Processed securely through Whop. We do not store card details.</li>
                            <li><strong className="text-white">Usage data:</strong> How you interact with our website, which pages you visit, and which features you use — collected via analytics.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">3. How We Use Your Information</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>To generate and deliver your AI visibility audit and Beast Mode report</li>
                            <li>To process payments and manage your subscription</li>
                            <li>To send service-related communications (audit results, updates)</li>
                            <li>To improve our platform and develop new features</li>
                            <li>To comply with legal obligations</li>
                        </ul>
                        <p className="mt-3">We do not sell your personal data to third parties. We do not use your business information to train AI models.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">4. AI Analysis Processing</h2>
                        <p>When you run an AI visibility audit, we send your company name, domain, and industry to third-party AI APIs (OpenAI, Anthropic, Perplexity, Google) to generate your report. This data is processed under each provider&apos;s terms of service and is not retained by us beyond the duration of the API call.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">5. Cookies and Tracking</h2>
                        <p>We use cookies for session management and analytics. We may use Google Analytics or similar tools to understand how visitors use our site. You can disable cookies in your browser settings, though some features may not function correctly.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">6. Data Retention</h2>
                        <p>We retain your data for as long as your account is active or as needed to provide services. Audit results are retained for 90 days unless you request earlier deletion. You may request deletion of your data at any time by emailing <a href="mailto:hello@advertsgpt.com" className="text-primary hover:underline">hello@advertsgpt.com</a>.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">7. Your Rights</h2>
                        <p>Depending on your location, you may have the right to:</p>
                        <ul className="list-disc pl-6 space-y-2 mt-3">
                            <li>Access the personal data we hold about you</li>
                            <li>Request correction of inaccurate data</li>
                            <li>Request deletion of your data</li>
                            <li>Object to or restrict processing of your data</li>
                            <li>Data portability</li>
                        </ul>
                        <p className="mt-3">To exercise these rights, email <a href="mailto:hello@advertsgpt.com" className="text-primary hover:underline">hello@advertsgpt.com</a>.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">8. Security</h2>
                        <p>We use industry-standard security measures including encrypted connections (HTTPS), secure API key storage, and access controls. No transmission over the internet is 100% secure. We cannot guarantee absolute security but take reasonable precautions to protect your data.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">9. Third-Party Services</h2>
                        <p>Our service integrates with:</p>
                        <ul className="list-disc pl-6 space-y-2 mt-3">
                            <li><strong className="text-white">Whop</strong> — payment processing and subscription management</li>
                            <li><strong className="text-white">OpenAI, Anthropic, Perplexity, Google</strong> — AI analysis APIs</li>
                            <li><strong className="text-white">Vercel</strong> — hosting infrastructure</li>
                        </ul>
                        <p className="mt-3">Each has their own privacy policy governing their use of data.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">10. Changes to This Policy</h2>
                        <p>We may update this policy periodically. We will notify you of material changes via email or a prominent notice on our website. Continued use after changes constitutes acceptance.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">11. Contact</h2>
                        <p>Questions about this policy? Email us at <a href="mailto:hello@advertsgpt.com" className="text-primary hover:underline">hello@advertsgpt.com</a>.</p>
                    </section>
                </div>
            </div>
        </main>
    );
}
