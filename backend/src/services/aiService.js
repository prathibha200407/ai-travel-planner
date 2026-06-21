const { GoogleGenAI } = require("@google/genai");

const generateItinerary = async (
  destination,
  days,
  budgetType,
  interests
) => {



  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

const prompt = `
Generate a travel plan.

Destination: ${destination}
Days: ${days}
Budget: ${budgetType}
Interests: ${interests.join(", ")}

Return ONLY valid JSON.

{
  "destination": "",
  "days": 0,
  "budget": "",
  "interests": [],

  "itinerary": [
    {
      "day": 1,
      "theme": "",

      "morning": {
        "activity": "",
        "food_suggestion": ""
      },

      "afternoon": {
        "activity": "",
        "food_suggestion": ""
      },

      "evening": {
        "activity": "",
        "food_suggestion": ""
      }
    }
  ],

  "estimated_budget": {
    "grand_total": "",
    "notes": "",
    "accommodation": "",
    "food": "",
    "transport": "",
    "activities": "",
    "miscellaneous": ""
  },

  "hotel_recommendations": [
    {
      "name": "",
      "area": "",
      "description": "",
      "price_range_per_night": ""
    }
  ]
}

Return ONLY JSON.
No markdown.
No explanation.
`;

const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: prompt,
});

  const text = response.text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(text);
};

module.exports = {
  generateItinerary,
};