"use client";

import { Suspense } from "react";
import { ResultsContent } from "./ResultsContent";

export default function ResultsPage() {
    return (
        <Suspense fallback={<ResultsLoading />}>
            <ResultsContent />
        </Suspense>
    );
}

function ResultsLoading() {
    return (
        <main className="min-h-screen bg-[#02040a] flex items-center justify-center">
            <div className="text-center space-y-4">
                <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" />
                <p className="text-gray-400 font-mono text-sm">Analyzing your brand...</p>
            </div>
        </main>
    );
}
