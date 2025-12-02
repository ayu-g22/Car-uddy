import { GoogleGenerativeAI } from "@google/generative-ai";

export async function GET() {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash"
    });

    const result = await model.generateContent("Hello");
    return Response.json({ output: result.response.text() });
  } catch (err) {
    console.error("Gemini Error:", err);
    return Response.json({ error: err.message }, { status: 500 });
  }
}
