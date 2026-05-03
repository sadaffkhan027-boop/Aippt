import api from './axiosInstance';

/**
 * Search Pexels via the backend proxy.
 * Returns an array of { id, url, thumb, full, alt, author, authorLink }
 */
export const searchPhotos = async (query, count = 9) => {
    const res = await api.get('/api/pexels/search', {
        params: { q: query, count },
    });
    return res.data.photos;
};
