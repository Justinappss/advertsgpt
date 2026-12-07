"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "../ui/Button";
import { Logo } from "../ui/Logo";
import Link from "next/link";
import { clsx } from "clsx";
import { PILLARS } from "@/lib/site";

const MORE = [
    { title: "Packages", desc: "Fixed prices, agreed in writing", href: "/#packages" },
    { title: "Jobs Claude can do", desc: "Free list by trade", href: "/jobs-claude-can-do" },
    { title: "About Justin", desc: "Founder of AdvertsGPT", href: "/about" },
    { title: "Blog", desc: "Notes on being found in AI answers", href: "/blog" },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const links = [
        { name: "Claude set-up", href: "/ai-setup" },
        { name: "Bots", href: "/automations" },
        { name: "Pricing", href: "/#packages" },
        { name: "Guide", href: "/jobs-claude-can-do" },
        { name: "About", href: "/about" },
    ];

    return (
        <nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
                isScrolled ? "border-b border-white/10 bg-black/50 py-4 backdrop-blur-xl" : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between gap-4">
                    <Link href="/" className="flex items-center" aria-label="AdvertsGPT home">
                        <Logo iconSize={40} />
                    </Link>

                    <div className="hidden items-center gap-6 lg:flex">
                        <div
                            className="relative"
                            onMouseEnter={() => setIsServicesOpen(true)}
                            onMouseLeave={() => setIsServicesOpen(false)}
                        >
                            <button className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-white">
                                Work
                                <ChevronDown className={`h-3.5 w-3.5 transition ${isServicesOpen ? "rotate-180" : ""}`} />
                            </button>
                            <AnimatePresence>
                                {isServicesOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 8 }}
                                        className="absolute left-1/2 top-full z-50 mt-3 w-[520px] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0f] shadow-2xl"
                                    >
                                        <div className="grid grid-cols-1 gap-1 p-3">
                                            {PILLARS.map((pillar) => (
                                                <Link
                                                    key={pillar.id}
                                                    href={pillar.href}
                                                    onClick={() => setIsServicesOpen(false)}
                                                    className="rounded-xl px-3 py-3 hover:bg-white/[0.04]"
                                                >
                                                    <p className="text-sm font-semibold text-white">{pillar.label}</p>
                                                    <p className="mt-0.5 text-xs text-gray-400">{pillar.benefit}</p>
                                                </Link>
                                            ))}
                                        </div>
                                        <div className="grid grid-cols-2 gap-1 border-t border-white/10 p-3">
                                            {MORE.map((item) => (
                                                <Link
                                                    key={item.href}
                                                    href={item.href}
                                                    onClick={() => setIsServicesOpen(false)}
                                                    className="rounded-xl px-3 py-2 hover:bg-white/[0.04]"
                                                >
                                                    <p className="text-sm font-semibold text-white">{item.title}</p>
                                                    <p className="text-xs text-gray-500">{item.desc}</p>
                                                </Link>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        {links.map((link) => (
                            <Link key={link.href} href={link.href} className="text-sm font-medium text-gray-300 hover:text-white">
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    <div className="hidden lg:block">
                        <Link href="/ai-setup">
                            <Button variant="glow" size="sm" icon={<ArrowRight className="h-4 w-4" />}>
                                Get a written price
                            </Button>
                        </Link>
                    </div>

                    <button
                        className="text-white lg:hidden"
                        onClick={() => setIsMobileMenuOpen((open) => !open)}
                        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                    >
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden border-b border-white/10 bg-[#0a0c10] lg:hidden"
                    >
                        <div className="container mx-auto flex flex-col gap-4 px-6 py-6">
                            {PILLARS.map((pillar) => (
                                <Link
                                    key={pillar.id}
                                    href={pillar.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-lg font-display font-bold text-white"
                                >
                                    {pillar.label}
                                </Link>
                            ))}
                            {links.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-lg font-display font-bold text-white"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link href="/blog" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-display font-bold text-white">
                                Blog
                            </Link>
                            <Link href="/ai-setup" onClick={() => setIsMobileMenuOpen(false)}>
                                <Button variant="glow" size="lg" className="w-full">
                                    Get a written price
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
