const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const modelsToTest = [
  "gemini-flash-latest",
  "gemini-2.0-flash-lite",
  "gemini-2.5-flash"
];

async function run() {
  for (const modelId of modelsToTest) {
    try {
      console.log("\\nTesting " + modelId + "...");
      const model = genAI.getGenerativeModel({ model: modelId });
      const res = await model.generateContent("Say 'hello' in pure JSON like {\\"msg\\": \\"hello\\"}");
      console.log("SUCCESS for " + modelId + "! Output: " + res.response.text().trim());
      // Found a working model!
    } catch(err) {
      console.log("FAILED for " + modelId + ": " + err.message);
    }
  }
}
run();
