import express from 'express';
import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

router.post('/generate-lesson', async (req, res) => {
  const { courseTitle, topic, language } = req.body;

  if (!GEMINI_API_KEY) {
    return res.status(500).json({ error: 'AI API key not configured' });
  }

  const prompt = `
    You are an expert educator for the Darasa la EAC platform. 
    Generate a lesson for the course "${courseTitle}" on the topic "${topic}".
    The target audience is East African youth.
    Language: ${language} (sw for Swahili, en for English, fr for French).
    Format the output as JSON with the following structure:
    {
      "title": "Lesson Title",
      "content": "Lesson content in markdown format. Use simple, engaging language.",
      "tip": "A practical pro-tip for the student.",
      "roast": "A funny but encouraging roast if the student finishes this as their last lesson."
    }
    Include cultural context relevant to East Africa.
  `;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    const data = await response.json();
    const textContent = data.candidates[0].content.parts[0].text;
    
    // Extract JSON from the markdown-wrapped text if necessary
    const jsonMatch = textContent.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      res.json(JSON.parse(jsonMatch[0]));
    } else {
      res.json({ content: textContent });
    }
  } catch (err) {
    console.error('AI Generation failed:', err);
    res.status(500).json({ error: 'Failed to generate AI content' });
  }
});

export default router;
