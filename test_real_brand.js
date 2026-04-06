async function testRealBrand() {
    console.log("🚀 Testing REAL Brand Recognition (Nike)...");

    try {
        const response = await fetch('http://localhost:3000/api/real-analysis', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                companyName: "Nike",
                domain: "nike.com",
                productsServices: "athletic footwear, apparel, and equipment",
                geography: "Global",
                industry: "Retail/Apparel"
            })
        });

        const data = await response.json();
        console.log(`\nOverall Score for Nike: ${data.overallScore}`);

        ['chatgpt', 'claude', 'perplexity', 'gemini'].forEach(p => {
            const platform = data.platforms[p];
            console.log(`\n--- [${p.toUpperCase()}] ---`);
            console.log(`Score: ${platform.score}`);
            console.log(`Findings: ${JSON.stringify(platform.findings)}`);
        });

    } catch (error) {
        console.error("Test failed:", error.message);
    }
}

testRealBrand();
