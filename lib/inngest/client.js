import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "careerpilot-ai", // Unique app ID
  name: "CareerPilot AI",
  credentials: {
    gemini: {
      apiKey: process.env.GEMINI_API_KEY,
    },
  },
});
