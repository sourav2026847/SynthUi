import OpenAI from "openai";
import 'dotenv/config';

const AI = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});

async function main() {
    try {
        const response = await AI.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [{ role: "user", content: "Test" }],
            max_tokens: 800,
            temperature: 0.7,
        });
        console.log(response);
    } catch(err) {
        console.log("ERROR:", err.message);
        console.log(err.response?.data);
    }
}
main();
