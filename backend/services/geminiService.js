const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateFromGemini(prompt) {
    try {
        const modelName = process.env.GEMINI_MODEL || "gemini-2.5-flash";

        const response = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
        });

        const text = response.text;

        if (!text) {
            throw new Error("Empty response from Gemini");
        }

        return text;

    } catch (err) {
        console.log(err);
        console.error("Gemini Service Error:", err.message);
        throw err;
    }
}

module.exports = generateFromGemini;