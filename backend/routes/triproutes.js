const express = require("express");
const router = express.Router();
const Trip = require("../models/Trip");
const OpenAI = require("openai");
// Gemini setup
const client = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
});



router.post("/add-trip", async (req, res) => {
  try {
    const formData = req.body;

    // Save trip in DB
    const newTrip = new Trip(formData);
    await newTrip.save();

    // Prompt
    const prompt = `
You are an expert travel planner specializing in Jharkhand tourism.

Create a detailed, realistic, and helpful travel itinerary ONLY for Jharkhand (India) based on the user's preferences.
You are a professional local travel guide from Jharkhand with deep knowledge of hidden gems, routes, and culture.

Create a personalized Jharkhand travel itinerary.

Name: ${formData.name}
Budget: ${formData.budget}
Days: ${formData.days}
Interests: ${(formData.interests || []).join(", ")}
Travel Type: ${formData.travelType}
Season: ${formData.season}

Instructions:
1. Create a clear day-wise itinerary (Day 1, Day 2, etc.)
2. Suggest only Jharkhand locations (e.g., Ranchi, Netarhat, Betla National Park, Deoghar, Patratu Valley, Hundru Falls, etc.)
3. Match places with user interests (nature, wildlife, spiritual, etc.)
4. Keep the total trip within the given budget
5. Include estimated daily costs (travel, food, stay)
6. Suggest local experiences (tribal culture, local food, festivals)
7. Provide practical travel tips (best routes, safety, weather tips)
8. Avoid suggesting places outside Jharkhand
9. Keep the language natural, simple, and human-like (not robotic)
Plan each day in detail (morning, afternoon, evening)
- Suggest specific Jharkhand destinations only (no other states)
- Include hidden gems along with famous places
- Add realistic travel routes (how to go from one place to another)
- Include food recommendations (local dishes)
- Keep budget realistic and practical
- Add safety and travel tips

Output Format:
- Day-wise itinerary
- Cost breakdown
- Must-visit places summary
- Travel tips
 Natural and engaging
- Easy to read
- Practical for real travel


End with a short motivational line for the traveler.
Tone:
Friendly, natural, and helpful like a local Jharkhand travel guide.
IMPORTANT:
Do NOT suggest any place outside Jharkhand.
`;
 const response = await client.responses.create({
      model: "gpt-5-mini", // fast + cheap
      input: prompt,
    });

    const text = response.output_text;

    res.status(200).json({
      success: true,
      plan: text,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;