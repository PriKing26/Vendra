export async function handler(event) {
  try {
    const { prompt, currency } = JSON.parse(event.body || "{}");
    const apiKey = process.env.GEMINI_API_KEY;

    const systemInstruction = `You are Vendra, an AI store builder. A merchant says: "${prompt}". Currency: "${currency}".
    Return ONLY valid JSON with:
    - brandName (catchy 2-word store name)
    - products (array of 3 objects, each with: name, price (realistic number in ${currency}), desc (short punchy 12-word sales pitch), emoji)
    - igCaption (high-converting Instagram launch post with hashtags)
    - fbCaption (friendly Facebook launch post)`;

    const response = await fetch(
      `https://googleapis.com{apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: systemInstruction }] }],
          generationConfig: { responseMimeType: "application/json" }
        })
      }
    );

    const data = await response.json();
    const aiText = data.candidates[0].content.parts[0].text;

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: aiText
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "AI generation failed" })
    };
  }
}
