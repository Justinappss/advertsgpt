const apiKey = "AIzaSyAXaaIw9RF5ly6D0Kr5S11YhGYvlCv2f9w";

async function testGemini() {
    const models = [
        "gemini-2.0-flash",
        "gemini-2.5-flash",
        "gemini-flash-latest"
    ];

    for (const model of models) {
        console.log(`Testing model: ${model}...`);
        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: "Say hello" }]
                    }]
                }),
            });

            const data = await response.json();
            if (response.ok) {
                console.log(`✅ Model ${model} works! Answer: ${data.candidates[0].content.parts[0].text}`);
            } else {
                console.log(`❌ Model ${model} failed (${response.status}):`, JSON.stringify(data));
            }
        } catch (error) {
            console.log(`❌ Error testing ${model}:`, error.message);
        }
    }
}

testGemini();
