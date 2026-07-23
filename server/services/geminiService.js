const { GoogleGenerativeAI } = require("@google/generative-ai");
console.log("Gemini Key:", process.env.GEMINI_API_KEY);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const analyzeResume = async (resumeText) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const prompt = `
You are an expert ATS Resume Analyzer.

Analyze the following resume and provide:

1. ATS Score (out of 100)
2. Professional Summary
3. Top Strengths
4. Weaknesses
5. Missing Skills
6. Suggestions for Improvement

Resume:
${resumeText}
`;

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    return response;

  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};

module.exports = {
  analyzeResume,
};