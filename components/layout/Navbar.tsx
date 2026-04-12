"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, Search, Globe, Zap, Send, TrendingUp, Bot, ChevronDown } from "lucide-react";
import { Button } from "../ui/Button";
import { Logo } from "../ui/Logo";
import Link from "next/link";
import { clsx } from "clsx";

const SERVICES_DROPDOWN = [
    { icon: Search, title: "Prompt Intelligence Engine", desc: "Discover exact prompts your buyers ask AI", color: "text-cyan-400", href: "https://app.aiclicks.io/welcome?via=justin" },
    { icon: Globe, title: "Multi-Model Monitoring", desc: "Track your brand across 10 AI platforms", color: "text-violet-400", href: "https://app.aiclicks.io/welcome?via=justin" },
    { icon: Zap, title: "Strategic Action Plans", desc: "Clear 90-day roadmap to AI visibility", color: "text-amber-400", href: "#pricing" },
    { icon: Send, title: "Citation Outreach System", desc: "Get mentioned on sources AI engines cite", color: "text-emerald-400", href: "#pricing" },
    { icon: TrendingUp, title: "Opportunity Scanner", desc: "Find gaps your competitors are missing", color: "text-rose-400", href: "https://app.aiclicks.io/welcome?via=justin" },
    { icon: Bot, title: "Autonomous AI Agents", desc: "24/7 execution — content, fixing, tracking", color: "text-blue-400", href: "#pricing" },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Services", href: "#services" },
        { name: "AEO Grader", href: "#score" },
        { name: "How It Works", href: "#what-we-do" },
        { name: "Pricing", href: "#pricing" },
        { name: "Blog", href: "/blog" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
                isScrolled ? "py-4 bg-black/40 backdrop-blur-xl border-b border-white/10" : "py-8 bg-transparent"
            )}
        >
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <Logo iconSize={44} />
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) =>
                            link.name === "Services" ? (
                                <div
                                    key={link.name}
                                    className="relative"
                                    onMouseEnter={() => setIsServicesOpen(true)}
                                    onMouseLeave={() => setIsServicesOpen(false)}
                                >
                                    <button className="flex items-center gap-1 text-sm font-medium text-gray-400 hover:text-white transition-colors">
                                        Services
                                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isServicesOpen ? "rotate-180" : ""}`} />
                                    </button>
                                    <AnimatePresence>
                                        {isServicesOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 8 }}
                                                transition={{ duration: 0.15 }}
                                                className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[540px] bg-[#0a0a0f] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50"
                                            >
                                                <div className="p-3 grid grid-cols-2 gap-1">
                                                    {SERVICES_DROPDOWN.map((service) => (
                                                        <a
                                                            key={service.title}
                                                            href={service.href}
                                                            target={service.href.startsWith("http") ? "_blank" : undefined}
                                                            rel={service.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                                            onClick={() => setIsServicesOpen(false)}
                                                            className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.04] transition-colors group"
                                                        >
                                                            <div className={`mt-0.5 w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-white/20 transition-colors`}>
                                                                <service.icon className={`w-4 h-4 ${service.color}`} />
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-semibold text-white leading-tight">{service.title}</p>
                                                                <p className="text-xs text-gray-500 mt-0.5 leading-snug">{service.desc}</p>
                                                            </div>
                                                        </a>
                                                    ))}
                                                </div>
                                                <div className="px-4 py-3 border-t border-white/[0.06] bg-white/[0.02] flex items-center justify-between">
                                                    <span className="text-xs text-gray-500">Full-stack GEO platform</span>
                                                    <a href="#services" onClick={() => setIsServicesOpen(false)} className="text-xs text-primary font-bold flex items-center gap-1 hover:gap-2 transition-all">
                                                        View all services <ArrowRight className="w-3 h-3" />
                                                    </a>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : link.href.startsWith("/") ? (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-sm font-medium text-gray-400 hover:text-white transition-colors relative group"
                                >
                                    {link.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all group-hover:w-full" />
                                </Link>
                            ) : (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-sm font-medium text-gray-400 hover:text-white transition-colors relative group"
                                >
                                    {link.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all group-hover:w-full" />
                                </a>
                            )
                        )}
                    </div>

                    {/* CTA */}
                    <div className="hidden md:flex items-center gap-4">
                        <Button variant="ghost" className="text-primary font-bold" onClick={() => window.location.href = '/api/auth/login'}>
                            Login
                        </Button>
                        <Button 
                            variant="glow" 
                            size="sm" 
                            icon={<ArrowRight className="w-4 h-4" />}
                            onClick={() => document.getElementById('score')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            Get Started
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-white"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-surface border-b border-white/10 overflow-hidden"
                    >
                        <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
                            {navLinks.map((link) =>
                                link.href.startsWith("/") ? (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-2xl font-display font-bold text-white"
                                    >
                                        {link.name}
                                    </Link>
                                ) : (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-2xl font-display font-bold text-white"
                                    >
                                        {link.name}
                                    </a>
                                )
                            )}
                            <div className="pt-6 border-t border-white/10 flex flex-col gap-4">
                                <Button 
                                    variant="glow" 
                                    size="lg" 
                                    className="w-full"
                                    onClick={() => {
                                        setIsMobileMenuOpen(false);
                                        document.getElementById('score')?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                >
                                    Get Started
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
