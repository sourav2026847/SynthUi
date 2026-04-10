import axios from "axios";
import 'dotenv/config';

async function main() {
    try {
        const response = await axios.post(
            "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
            {
                model: "gemini-2.0-flash",
                messages: [{ role: "user", content: "Test" }],
                max_tokens: 800,
                temperature: 0.7,
            },
            {
                headers: {
                    "Authorization": `Bearer ${process.env.GEMINI_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );
        console.log(response.data);
    } catch(err) {
        console.log("ERROR axios:", err.message);
        console.log(err.response?.data);
    }
}
main();
