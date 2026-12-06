import { DISCLAIMER } from "@/lib/site";

export function Disclaimer({ className = "" }: { className?: string }) {
    return (
        <p className={`text-sm leading-relaxed text-gray-400 ${className}`}>
            {DISCLAIMER}
        </p>
    );
}
