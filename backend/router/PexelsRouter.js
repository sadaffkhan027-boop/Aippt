const express = require('express');
const router = express.Router();
const { searchPhotos } = require('../services/PexelsService');

// GET /api/pexels/search?q=mountains&count=9
router.get('/search', async (req, res) => {
    try {
        const { q, count } = req.query;
        if (!q) return res.status(400).json({ error: 'Query is required' });

        const photos = await searchPhotos(q, parseInt(count) || 9);
        res.json({ success: true, photos });

    } catch (err) {
        console.error('Pexels search error:', err.message);
        res.status(500).json({ error: 'Failed to fetch photos from Pexels' });
    }
});

module.exports = router;
