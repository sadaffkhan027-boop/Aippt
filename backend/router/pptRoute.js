const express = require("express");
const router = express.Router();

const generateFromGemini = require("../services/geminiService");
const PptxGenJS = require("pptxgenjs");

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
  console.log("GEMINI KEY:", process.env.GEMINI_API_KEY ? "Loaded ✅" : "MISSING ❌");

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
`;

    let slidesData;
    try {
      const aiRaw = await generateFromGemini(aiPrompt);
      console.log("Gemini raw response:", aiRaw);
      slidesData = extractJSON(aiRaw);
      console.log("Parsed slides:", slidesData);
    } catch (aiErr) {
      console.error("Gemini API Error:", aiErr.message);
      console.error("Full error:", aiErr.response?.data);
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

    return res.json(slidesData);

  } catch (err) {
    console.error("GENERATE ERROR:", err.message, err.stack);
    return res.status(500).json({ error: "Generation failed", details: err.message });
  }
});

/*REGENERATE*/
router.post("/regenerate-ppt", async (req, res) => {
  console.log("GEMINI KEY:", process.env.GEMINI_API_KEY ? "Loaded ✅" : "MISSING ❌");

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

    let slidesData;
    try {
      const aiRaw = await generateFromGemini(aiPrompt);
      console.log("Gemini raw response:", aiRaw);
      slidesData = extractJSON(aiRaw);
      console.log("Parsed slides:", slidesData);
    } catch (aiErr) {
      console.error("Gemini API Error:", aiErr.message);
      console.error("Full error:", aiErr.response?.data);
      slidesData = null;
    }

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

    return res.json(slidesData);

  } catch (err) {
    console.error("REGENERATE ERROR:", err.message);
    return res.status(500).json({ error: "Regeneration failed" });
  }
});

/*DOWNLOAD POWERPOINT*/
router.post("/download-ppt", async (req, res) => {
  try {
    const { slides } = req.body;

    if (!slides || !Array.isArray(slides) || slides.length === 0) {
      return res.status(400).json({ error: "Valid slides array required" });
    }

    const pres = new PptxGenJS();

    // Set presentation properties
    pres.defineLayout({ name: "LAYOUT1", master: "MASTER1" });

    slides.forEach((slide, index) => {
      const pptSlide = pres.addSlide();

      // Add background color
      pptSlide.background = { color: "FFFFFF" };

      // Add title
      pptSlide.addText(slide.title || `Slide ${index + 1}`, {
        x: 0.5,
        y: 0.5,
        w: 9,
        h: 0.8,
        fontSize: 44,
        bold: true,
        color: "1F4E78",
      });

      // Add bullet points
      if (slide.bullets && Array.isArray(slide.bullets)) {
        const bulletText = slide.bullets
          .map((bullet) => ({ text: bullet, options: { indent: 0 } }))
          .reduce((acc, curr) => {
            acc.push(curr);
            return acc;
          }, []);

        pptSlide.addText(bulletText, {
          x: 0.5,
          y: 1.5,
          w: 9,
          h: 5,
          fontSize: 18,
          color: "000000",
        });
      }
    });

    // Save to buffer
    const buffer = await pres.write({ outputType: "arraybuffer" });

    // Send as file
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.presentationml.presentation");
    res.setHeader("Content-Disposition", "attachment; filename=SlideForge.pptx");
    res.send(Buffer.from(buffer));

  } catch (err) {
    console.error("DOWNLOAD ERROR:", err.message);
    return res.status(500).json({ error: "Download failed", details: err.message });
  }
});

module.exports = router;