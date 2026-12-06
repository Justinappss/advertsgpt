import { OrbitRing } from "../visual/RobotStage";

export function InnerHero({
    kicker,
    title,
    children,
}: {
    kicker: string;
    title: string;
    children: React.ReactNode;
}) {
    return (
        <header className="relative overflow-hidden px-6 pb-8 pt-32">
            <div className="pointer-events-none absolute right-0 top-16 hidden h-72 w-72 md:block" aria-hidden="true">
                <OrbitRing radius={110} />
            </div>
            <div className="container relative z-[1] mx-auto max-w-3xl">
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary">{kicker}</p>
                <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-white md:text-6xl">{title}</h1>
                <div className="mt-5 text-lg leading-relaxed text-gray-300">{children}</div>
            </div>
        </header>
    );
}
