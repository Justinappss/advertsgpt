async function testAccuracy() {
    const testCases = [
        {
            name: "XyloZorb Quantum Fluids",
            domain: "xylozorb-quantum.io",
            desc: "Quantum computing fluids for cooling",
            geo: "Global"
        }
    ];

    console.log("🚀 Deep Audit of Fake Brand Handling...\n");

    for (const test of testCases) {
        try {
            const response = await fetch("http://localhost:3000/api/real-analysis", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    companyName: test.name,
                    domain: test.domain,
                    productsServices: test.desc,
                    geography: test.geo,
                    industry: "Misc"
                })
            });

            const data = await response.json();
            console.log(`Overall Score for FAKE brand: ${data.overallScore}`);

            for (const [key, platform] of Object.entries(data.platforms)) {
                console.log(`\n--- [${key.toUpperCase()}] ---`);
                console.log(`Score: ${platform.score}`);
                console.log(`Findings: ${JSON.stringify(platform.findings)}`);
                // Note: I need to make sure the endpoint returns rawResponse for debugging if I want to see it
            }
        } catch (error) {
            console.error(`❌ Error:`, error.message);
        }
    }
}

testAccuracy();
