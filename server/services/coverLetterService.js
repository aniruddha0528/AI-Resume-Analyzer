const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const generateCoverLetter = async (resumeText, jobDescription) => {
  try {
    const prompt = `
You are an expert HR recruiter.

Using the resume and job description below, write a professional cover letter.

Requirements:
- Address it as "Dear Hiring Manager,"
- Keep it between 250–350 words.
- Highlight the candidate's most relevant skills.
- Explain why the candidate is a good fit.
- End professionally.
- Return only the cover letter.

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
      temperature: 0.5,
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

module.exports = {
  generateCoverLetter,
};