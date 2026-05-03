const express = require("express");
const cors = require("cors");

const app = express();

require('dotenv').config(); 
const express = require('express');

/*MIDDLEWARE*/
app.use(cors());
app.use(express.json());

/*ROUTES*/
const pptRoute = require("./router/pptRoute");
app.use("/api", pptRoute);

/*UNSPLASH ROUTES*/
app.use('/api/unsplash', require('./router/UnsplashRouter'));

/*TEST ROUTE*/
app.get("/api/test", (req, res) => {
  res.json({ message: "API working" });
});

/*CLEAN TOPIC FUNCTION*/
function cleanTopicText(topic) {
  if (!topic) return "Presentation";

  const cleaned = topic
    .toLowerCase()
    .replace(/i need|ppt|slides|presentation|with pictures|on/gi, "")
    .trim();

  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

/*GENERATE SLIDES*/
app.post("/api/generate", (req, res) => {
  try {
    let { topic, tone, slideCount } = req.body;

    if (!topic || topic.trim() === "") {
      return res.status(400).json({ error: "Topic required" });
    }

    tone = tone || "Professional";
    const count = Math.min(Math.max(Number(slideCount) || 5, 3), 12);

    const finalTopic = cleanTopicText(topic);

    const slides = [];

    for (let i = 0; i < count; i++) {
      if (i === 0) {
        slides.push({
          title: finalTopic,
          subtitle: `A ${tone} presentation`,
        });
      } 
      else if (i === count - 1) {
        slides.push({
          title: "Thank You",
          subtitle: "Any Questions?",
        });
      } 
      else {
        slides.push({
          title: `${finalTopic} - Part ${i}`,
          bullets: [
            `Overview of ${finalTopic}`,
            `Key concept ${i}`,
            `Real-world example ${i}`,
          ],
        });
      }
    }

    return res.json(slides);

  } catch (err) {
    console.error("GENERATE ERROR:", err);
    return res.status(500).json({ error: "Generation failed" });
  }
});

/*REGENERATE SLIDES*/
app.post("/api/regenerate-PPt", (req, res) => {
  try {
    let { topic, tone, slideCount } = req.body;

    if (!topic || topic.trim() === "") {
      return res.status(400).json({ error: "Topic required" });
    }

    tone = tone || "Professional";
    const count = Math.min(Math.max(Number(slideCount) || 5, 3), 12);

    const finalTopic = cleanTopicText(topic);

    const slides = [];

    for (let i = 0; i < count; i++) {
      if (i === 0) {
        slides.push({
          title: `${finalTopic} (Improved)`,
          subtitle: `Enhanced ${tone} version`,
        });
      } 
      else if (i === count - 1) {
        slides.push({
          title: "Thank You",
          subtitle: "Let’s discuss!",
        });
      } 
      else {
        slides.push({
          title: `${finalTopic} - Deep Dive ${i}`,
          bullets: [
            `Deeper insight into ${finalTopic}`,
            `Advanced idea ${i}`,
            `Use case ${i}`,
          ],
        });
      }
    }

    return res.json(slides);

  } catch (err) {
    console.error("REGENERATE ERROR:", err);
    return res.status(500).json({ error: "Regeneration failed" });
  }
});

/*START SERVER*/
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});