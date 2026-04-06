"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "glow";
    size?: "sm" | "md" | "lg";
    icon?: React.ReactNode;
    children: React.ReactNode;
}

const variants = {
    primary: "bg-primary text-black font-bold border-b-4 border-primary/50 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)]",
    secondary: "bg-secondary text-white font-bold border-b-4 border-secondary/50 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(112,0,255,0.3)] hover:shadow-[0_0_30px_rgba(112,0,255,0.6)]",
    outline: "bg-transparent border border-white/10 text-white hover:bg-white/5 hover:border-white/30 backdrop-blur-sm",
    ghost: "bg-transparent text-gray-400 hover:text-white hover:bg-white/5",
    glow: "bg-gradient-to-r from-primary via-secondary to-accent text-white font-bold animate-pulse-slow hover:opacity-90 shadow-[0_0_40px_rgba(112,0,255,0.5)]",
};

const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", icon, children, ...props }, ref) => {
        return (
            <motion.button
                ref={ref}
                whileTap={{ scale: 0.98 }}
                className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none relative overflow-hidden group font-display tracking-wide",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            >
                {variant !== "outline" && variant !== "ghost" && (
                    <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-xl" />
                )}
                <span className="relative z-10 flex items-center gap-2">
                    {children}
                    {icon && <span className="text-current">{icon}</span>}
                </span>
            </motion.button>
        );
    }
);
Button.displayName = "Button";
