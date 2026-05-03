const express = require("express");
const router = express.Router();

const generateFromGemini = require("../services/geminiService");
const { searchPhotos, getRandomPhoto } = require("../services/UnsplashService");

/*SAFE JSON PARSER*/
function extractJSON(text) {
  try {
    const start = text.indexOf("[");
    const end = text.lastIndexOf("]") + 1;

    if (start === -1 || end === -1) return null;

    return JSON.parse(text.slice(start, end));
  } catch {
    return null;
  }
}

/*GENERATE*/
router.post("/generate", async (req, res) => {
  try {
    const { topic, slideCount, tone } = req.body;

    if (!topic) {
      return res.status(400).json({ error: "Topic is required" });
    }

    const count = Math.min(Math.max(Number(slideCount) || 5, 3), 12);

    const aiPrompt = `
Create ${count} presentation slides on "${topic}".
Tone: ${tone || "Professional"}

Return ONLY JSON array like:
[
  {
    "title": "Slide title",
    "bullets": ["Point 1", "Point 2", "Point 3"]
  }
]
`
    let slidesData;
    try {
      const aiRaw = await generateFromGemini(aiPrompt);
      slidesData = extractJSON(aiRaw);
      console.log(slidesData);
      
    } catch (aiErr) {
      console.error("Gemini API Error:", aiErr.message);
      console.log("Using fallback slides");
      slidesData = null;
    }

    if (!slidesData) {
      slidesData = Array.from({ length: count }, (_, i) => ({
        title: i === 0 ? topic : `${topic} - Part ${i}`,
        bullets: [
          `Overview of ${topic}`,
          `Key concept ${i}`,
          `Example ${i}`,
        ],
      }));
    }

    // Add images to slides
    for (let i = 0; i < slidesData.length; i++) {
      const slide = slidesData[i];
      try {
        const query = slide.title || topic;
        const photos = await searchPhotos(query, 1);
        if (photos && photos.length > 0) {
          slide.image = photos[0].url;
          slide.imageThumb = photos[0].thumb;
        } else {
          // Fallback to random photo
          const randomPhoto = await getRandomPhoto(query);
          slide.image = randomPhoto.url;
          slide.imageThumb = randomPhoto.thumb;
        }
      } catch (imgErr) {
        console.error(`Failed to fetch image for slide ${i}:`, imgErr.message);
        slide.image = null;
      }
    }

    return res.json(slidesData);

  } catch (err) {
    console.error("GENERATE ERROR:", err.message, err.stack);
    return res.status(500).json({ error: "Generation failed", details: err.message });
  }
});

/*REGENERATE*/
router.post("/regenerate", async (req, res) => {
  try {
    const { topic, slideCount, tone } = req.body;

    if (!topic) {
      return res.status(400).json({ error: "Topic is required" });
    }

    const count = Math.min(Math.max(Number(slideCount) || 5, 3), 12);

    const aiPrompt = `
Improve a presentation on "${topic}".
Make it more engaging and clear.

Return ONLY JSON:
[
  {
    "title": "Slide title",
    "bullets": ["Point 1", "Point 2", "Point 3"]
  }
]
`;

    const aiRaw = await generateFromGemini(aiPrompt);

    let slidesData = extractJSON(aiRaw);

    if (!slidesData) {
      slidesData = Array.from({ length: count }, (_, i) => ({
        title: `${topic} (Improved ${i})`,
        bullets: [
          `Better explanation ${i}`,
          `Stronger insight ${i}`,
          `Use case ${i}`,
        ],
      }));
    }

    // Add images to slides
    for (let i = 0; i < slidesData.length; i++) {
      const slide = slidesData[i];
      try {
        const query = slide.title || topic;
        const photos = await searchPhotos(query, 1);
        if (photos && photos.length > 0) {
          slide.image = photos[0].url;
          slide.imageThumb = photos[0].thumb;
        } else {
          // Fallback to random photo
          const randomPhoto = await getRandomPhoto(query);
          slide.image = randomPhoto.url;
          slide.imageThumb = randomPhoto.thumb;
        }
      } catch (imgErr) {
        console.error(`Failed to fetch image for slide ${i}:`, imgErr.message);
        slide.image = null;
      }
    }

    return res.json(slidesData);

  } catch (err) {
    console.error("REGENERATE ERROR:", err.message);
    return res.status(500).json({ error: "Regeneration failed" });
  }
});

module.exports = router;