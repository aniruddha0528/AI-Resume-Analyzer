const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// ==========================
// Resume Analysis
// ==========================
const analyzeResume = async (resumeText) => {
  try {
    const prompt = `
You are an expert ATS Resume Analyzer.

Analyze the following resume and return your response in this exact format:

ATS Score: XX/100

Professional Summary:
...

Strengths:
- ...
- ...
- ...

Weaknesses:
- ...
- ...
- ...

Missing Skills:
- ...
- ...
- ...

Suggestions:
- ...
- ...
- ...

Resume:
${resumeText}
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.4,
    });

    return completion.choices[0].message.content;

  } catch (error) {
    console.error("Groq Resume Analysis Error:", error);
    throw error;
  }
};

// ==========================
// Job Description Match
// ==========================
const matchResumeWithJD = async (resumeText, jobDescription) => {
  try {
    const prompt = `
You are an expert ATS Resume Matcher.

Compare the resume with the Job Description.

Return ONLY in this format:

Match Score: XX%

Matching Skills:
- Skill 1
- Skill 2
- Skill 3

Missing Skills:
- Skill 1
- Skill 2
- Skill 3

Suggestions:
- Suggestion 1
- Suggestion 2
- Suggestion 3

Resume:
${resumeText}

Job Description:
${jobDescription}
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.3,
    });

    return completion.choices[0].message.content;

  } catch (error) {
    console.error("Groq JD Match Error:", error);
    throw error;
  }
};

module.exports = {
  analyzeResume,
  matchResumeWithJD,
};