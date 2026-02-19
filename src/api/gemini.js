export async function handler(event) {
    if (event.httpMethod !== "POST") {
        return { statusCode: 405, body: "Method not allowed" };
    }

    try {
        const { message, systemPrompt } = JSON.parse(event.body);

        const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: `${systemPrompt}\n\nUser: ${message}\n\nAssistant:`
                                }
                            ]
                        }
                    ]
                })
            }
        );

        const data = await res.json();

        const text =
            data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

        return {
            statusCode: 200,
            body: JSON.stringify({ text })
        };
    } catch (e) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Gemini failed" })
        };
    }
}
