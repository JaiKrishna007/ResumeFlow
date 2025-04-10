import { GoogleGenAI } from "@google/genai";
import * as dotenv from "dotenv";
dotenv.config();

const base64Docx = Buffer.from('UEsFBgAAAAAAAAAAAAAAAAAAAAAAAA==', 'base64').toString('base64');

async function test(modelName) {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        const response = await ai.models.generateContent({
        model: modelName,
        contents: [
            {
            role: "user",
            parts: [
                {
                text: "Analyze the provided resume document."
                },
                {
                inlineData: {
                    data: base64Docx,
                    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
                }
                }
            ]
            }
        ]
        });
        console.log(`${modelName}: success: ${response.text.substring(0, 50)}`);
    } catch (e) {
        console.error(`${modelName}: ${e.message}`);
    }
}
async function run() {
    await test("gemini-flash-latest");
}
run();
