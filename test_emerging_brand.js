async function testEmergingBrand() {
    console.log("🚀 Testing EMERGING Brand Recognition (Simulating a new brand)...");

    try {
        const response = await fetch('http://localhost:3000/api/real-analysis', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                companyName: "Reliable Trading", // Using the user's brand which might be new
                domain: "reliable.daijavu.uk",
                productsServices: "educational trading platform, options trading education",
                geography: "UK",
                industry: "Financial Education"
            })
        });

        const data = await response.json();
        console.log(`\nOverall Score for Emerging Brand: ${data.overallScore}`);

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

testEmergingBrand();
