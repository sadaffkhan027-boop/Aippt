const express = require('express');
const router = express.Router();
const Presentation = require('../model/PresentationModel');
const userAuth = require('../middleware/auth');

/* ── POST /api/presentations/save
   Save a generated presentation to the logged-in user's account */
router.post('/save', userAuth, async (req, res) => {
    try {
        const { topic, tone, slideCount, slides } = req.body;

        if (!slides || !Array.isArray(slides) || slides.length === 0) {
            return res.status(400).json({ error: 'Slides array is required' });
        }

        const presentation = new Presentation({
            userId: req.user._id,
            topic: topic || 'Untitled',
            tone: tone || 'Professional',
            slideCount: slides.length,
            slides,
        });

        const saved = await presentation.save();
        res.status(201).json({ message: 'Saved', presentation: saved });

    } catch (err) {
        console.error('Save presentation error:', err.message);
        res.status(500).json({ error: 'Failed to save presentation' });
    }
});

/* ── GET /api/presentations/mine
   Get all presentations saved by the logged-in user (newest first) */
router.get('/mine', userAuth, async (req, res) => {
    try {
        const presentations = await Presentation
            .find({ userId: req.user._id })
            .sort({ createdAt: -1 })
            .select('topic tone slideCount createdAt slides');

        res.json(presentations);

    } catch (err) {
        console.error('Fetch presentations error:', err.message);
        res.status(500).json({ error: 'Failed to fetch presentations' });
    }
});

/* ── GET /api/presentations/:id
   Get a single saved presentation by ID */
router.get('/:id', userAuth, async (req, res) => {
    try {
        const presentation = await Presentation.findOne({
            _id: req.params.id,
            userId: req.user._id,
        });

        if (!presentation) return res.status(404).json({ error: 'Not found' });

        res.json(presentation);

    } catch (err) {
        console.error('Fetch presentation error:', err.message);
        res.status(500).json({ error: 'Failed to fetch presentation' });
    }
});

/* ── DELETE /api/presentations/:id
   Delete a saved presentation */
router.delete('/:id', userAuth, async (req, res) => {
    try {
        const result = await Presentation.findOneAndDelete({
            _id: req.params.id,
            userId: req.user._id,
        });

        if (!result) return res.status(404).json({ error: 'Not found' });

        res.json({ message: 'Deleted' });

    } catch (err) {
        console.error('Delete presentation error:', err.message);
        res.status(500).json({ error: 'Failed to delete presentation' });
    }
});

module.exports = router;
