import type { Metadata } from "next";
import { HomeStage } from "@/components/sections/HomeStage";

export const metadata: Metadata = {
    title: "Get recommended by ChatGPT, Perplexity and Gemini | AdvertsGPT",
    description: "AdvertsGPT helps businesses become the name an AI assistant gives when someone asks who to hire.",
    alternates: { canonical: "https://advertsgpt.com" },
    openGraph: {
        title: "Get recommended by ChatGPT, Perplexity and Gemini | AdvertsGPT",
        description: "When someone asks an AI who to hire, your business should be the name it gives.",
        url: "https://advertsgpt.com",
        siteName: "AdvertsGPT",
    },
};

export default function Home() {
    return <HomeStage />;
}
