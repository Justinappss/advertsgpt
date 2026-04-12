"use client";

import { Mail } from "lucide-react";
import { Logo } from "../ui/Logo";
import Link from "next/link";

const WHATSAPP_NUMBER = "447475278140";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20AdvertiseGPT%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20AEO%20services.`;
const LINKEDIN_URL = "https://www.linkedin.com/company/advertsgpt";

function LinkedInIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
    );
}

function WhatsAppIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
    );
}

export function Footer() {
    return (
        <footer id="contact" className="bg-surface border-t border-white/10 pt-24 pb-12 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center">
                            <Logo iconSize={40} textSize="text-xl" />
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            The world's first AEO (Answer Engine Optimization) agency. We help brands secure their dominance in the age of generative search.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="mailto:hello@advertsgpt.com"
                                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/40 transition-all text-xs font-bold"
                                aria-label="Email"
                            >
                                @
                            </a>
                            <a
                                href={LINKEDIN_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group w-10 h-10 rounded-lg bg-[#0A66C2]/10 border border-[#0A66C2]/20 flex items-center justify-center hover:bg-[#0A66C2]/20 hover:border-[#0A66C2]/50 hover:shadow-[0_0_16px_rgba(10,102,194,0.4)] transition-all duration-300"
                                aria-label="LinkedIn"
                            >
                                <LinkedInIcon className="w-4 h-4 text-[#0A66C2]" />
                            </a>
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group w-10 h-10 rounded-lg bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center hover:bg-[#25D366]/20 hover:border-[#25D366]/50 hover:shadow-[0_0_16px_rgba(37,211,102,0.3)] transition-all duration-300"
                                aria-label="WhatsApp"
                            >
                                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Capabilities</h4>
                        <ul className="space-y-4">
                            {["AEO Audit", "Knowledge Graphing", "LLM Performance", "GEO Strategy"].map((link) => (
                                <li key={link}>
                                    <button 
                                        onClick={() => link === "AEO Audit" ? document.getElementById('score')?.scrollIntoView({ behavior: 'smooth' }) : null}
                                        className="text-sm text-gray-400 hover:text-white transition-colors capitalize text-left"
                                    >
                                        {link}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Resources</h4>
                        <ul className="space-y-4">
                            {[
                                { label: "Free AEO Audit", href: "/#score" },
                                { label: "What Is GEO?", href: "/blog/what-is-geo-optimization" },
                                { label: "How to Rank in ChatGPT", href: "/blog/how-to-rank-in-chatgpt" },
                                { label: "AEO vs SEO Guide", href: "/blog/aeo-vs-seo" },
                                { label: "All Articles", href: "/blog" },
                            ].map(({ label, href }) => (
                                <li key={label}>
                                    <a href={href} className="text-sm text-gray-400 hover:text-white transition-colors">
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Get in Touch</h4>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-sm text-gray-400">
                                <Mail className="w-4 h-4 text-primary" />
                                <a href="mailto:hello@advertsgpt.com" className="hover:text-primary transition-colors">hello@advertsgpt.com</a>
                            </li>
<li>
                                <a
                                    href={WHATSAPP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-all duration-300"
                                >
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-[#25D366]/30 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                        <div className="relative w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center shadow-[0_0_12px_rgba(37,211,102,0.4)] group-hover:shadow-[0_0_20px_rgba(37,211,102,0.7)] transition-all duration-300 group-hover:scale-110">
                                            <WhatsAppIcon className="w-4 h-4 text-white" />
                                        </div>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-white font-semibold text-xs group-hover:text-[#25D366] transition-colors duration-300">Chat on WhatsApp</span>
                                        <span className="text-[11px] text-gray-500 font-mono">+44 7475 278140</span>
                                    </div>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-gray-500 font-mono uppercase tracking-widest">
                    <p>© 2026 AdvertiseGPT AI. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="/blog" className="hover:text-white transition-colors">Blog</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
