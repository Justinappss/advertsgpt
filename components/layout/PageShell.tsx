import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { GlobalGlow } from "../ui/GlobalGlow";
import { FlyingBots } from "../visual/FlyingBots";

export function PageShell({ children }: { children: React.ReactNode }) {
    return (
        <main className="relative min-h-screen bg-background">
            <GlobalGlow />
            <Navbar />
            <FlyingBots />
            {children}
            <Footer />
        </main>
    );
}
