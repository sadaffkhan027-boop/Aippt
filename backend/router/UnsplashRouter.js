const express = require('express');
const router = express.Router();
const { searchPhotos, getRandomPhoto, triggerDownload } = require('../services/unsplashService');

// GET /api/unsplash/search?q=mountains&count=9
router.get('/search', async (req, res) => {
    try {
        const { q, count } = req.query;
        if (!q) return res.status(400).json({ error: 'Query is required' });

        const photos = await searchPhotos(q, parseInt(count) || 9);
        res.json({ success: true, photos });

    } catch (err) {
        console.error('Unsplash search error:', err.message);
        res.status(500).json({ error: 'Failed to fetch photos' });
    }
});

// GET /api/unsplash/random?q=nature
router.get('/random', async (req, res) => {
    try {
        const { q } = req.query;
        const photo = await getRandomPhoto(q || 'abstract');
        res.json({ success: true, photo });

    } catch (err) {
        console.error('Unsplash random error:', err.message);
        res.status(500).json({ error: 'Failed to fetch photo' });
    }
});

// POST /api/unsplash/download
router.post('/download', async (req, res) => {
    try {
        const { downloadLocation } = req.body;
        if (!downloadLocation) return res.status(400).json({ error: 'downloadLocation required' });

        await triggerDownload(downloadLocation);
        res.json({ success: true });

    } catch (err) {
        console.error('Unsplash download track error:', err.message);
        res.status(500).json({ error: 'Failed to track download' });
    }
});

module.exports = router;