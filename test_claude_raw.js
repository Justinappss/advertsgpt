const apiKey = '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';
fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
        model: "claude-3-haiku-20240307",
        max_tokens: 10,
        messages: [{ role: "user", content: "hi" }],
    }),
})
    .then(async r => {
        console.log('Status:', r.status);
        console.log('Body:', await r.text());
    })
    .catch(e => console.error(e));
