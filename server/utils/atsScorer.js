const pdf = require('pdf-extraction');
const axios = require('axios');

const calculateATSScore = async (resumeUrl, jobDescription) => {
  try {
    // 1. Dynamic Import for the SDK
    const { GoogleGenerativeAI } = await import("@google/generative-ai");
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    // 2. Use the NEW Gemini 3 Flash model
    const model = genAI.getGenerativeModel({ 
      model: "gemini-3-flash-preview" 
    });

    // 3. Extraction
    const response = await axios.get(resumeUrl, { responseType: 'arraybuffer' });
    const data = await pdf(response.data);
    const resumeText = data.text;

    // 4. Generate Content with Gemini 3 logic
    const prompt = `Analyze this resume against the job description. 
    Return ONLY a JSON object: {"score": number, "summary": "string"}.
    Job: ${jobDescription}
    Resume: ${resumeText}`;

    // Note: Gemini 3 is optimized for "Thinking" levels. 
    // For ATS, 'medium' is perfect for balancing speed and accuracy.
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json", // Gemini 3 supports native JSON enforcement
      }
    });

    const responseText = result.response.text();
    return JSON.parse(responseText);

  } catch (error) {
    console.error("❌ Gemini 3 Error:", error.message);
    // Fallback if the preview model is hitting rate limits
    return { score: 0, summary: "Analysis failed with Gemini 3." };
  }
};

module.exports = calculateATSScore;