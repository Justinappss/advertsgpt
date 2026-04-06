"use client";

import Image from "next/image";
import { clsx } from "clsx";

interface LogoProps {
    className?: string;
    iconSize?: number;
    showText?: boolean;
    textSize?: string;
}

export function Logo({ 
    className, 
    iconSize = 40, 
    showText = true,
    textSize = "text-xl"
}: LogoProps) {
    return (
        <div className={clsx("flex items-center gap-3 group shrink-0 select-none", className)}>
            <div 
                className="relative shrink-0 flex items-center justify-center p-[2px] rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/5 shadow-2xl transition-all duration-500 group-hover:border-primary/30 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]" 
                style={{ width: iconSize, height: iconSize }}
            >
                {/* Glow behind logo */}
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-[10px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <Image
                    src="/images/logo-icon.png"
                    alt="AdvertiseGPT Logo Mark"
                    width={iconSize}
                    height={iconSize}
                    className="object-contain relative z-10 transition-transform duration-700 group-hover:scale-110"
                    priority
                />
            </div>
            
            {showText && (
                <span className={clsx("font-display font-bold tracking-tight transition-all duration-500", textSize)}>
                    <span className="text-white group-hover:text-primary transition-colors duration-500">Advertise</span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary ml-[1px]">GPT</span>
                </span>
            )}
        </div>
    );
}
