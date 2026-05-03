const axios = require('axios');

const PEXELS_BASE = 'https://api.pexels.com/v1';

const getHeaders = () => ({
    Authorization: process.env.PEXELS_API_KEY,
});

/**
 * Search Pexels for photos matching a keyword.
 * Returns a normalized array compatible with the rest of the app.
 */
const searchPhotos = async (query, count = 9) => {
    const res = await axios.get(`${PEXELS_BASE}/search`, {
        params: { query, per_page: count, orientation: 'landscape' },
        headers: getHeaders(),
    });

    const photos = res.data.photos || [];

    return photos.map(photo => ({
        id: String(photo.id),
        url: photo.src.large,
        thumb: photo.src.medium,
        full: photo.src.original,
        alt: photo.alt || query,
        author: photo.photographer,
        authorLink: photo.photographer_url,
    }));
};

/**
 * Get a single random Pexels photo for a keyword.
 */
const getRandomPhoto = async (query = 'abstract') => {
    const photos = await searchPhotos(query, 10);
    if (!photos.length) throw new Error('No photos found');
    return photos[Math.floor(Math.random() * photos.length)];
};

module.exports = { searchPhotos, getRandomPhoto };
