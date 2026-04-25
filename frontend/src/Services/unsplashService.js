import api from '../api/axiosInstance';

export const searchPhotos = async (query, count = 9) => {
    const res = await api.get('/api/unsplash/search', {
        params: { q: query, count }
    });
    return res.data.photos;
};

export const getRandomPhoto = async (query) => {
    const res = await api.get('/api/unsplash/random', {
        params: { q: query }
    });
    return res.data.photo;
};

export const trackDownload = async (downloadLocation) => {
    await api.post('/api/unsplash/download', { downloadLocation });
};