const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

exports.askLLM = async (question, context) => {
  try {
    if (!context) {
      return JSON.stringify({
        answer: "Not in provided documents",
        sources: [],
        confidence: "low"
      });
    }

    const prompt = `
Answer ONLY from context.
If not found say "Not in provided documents".

Context:
${context}

Question: ${question}

Return JSON:
{
 "answer": "",
 "sources": [],
 "confidence": ""
}
`;

    const res = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant", // ✅ FIXED MODEL
      messages: [{ role: "user", content: prompt }]
    });

    return res.choices[0].message.content;

  } catch (error) {
    console.error("GROQ ERROR:", error);

    return JSON.stringify({
      answer: "LLM failed",
      sources: [],
      confidence: "low"
    });
  }
};