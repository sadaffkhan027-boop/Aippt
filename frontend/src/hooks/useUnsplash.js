import { useState, useCallback } from 'react';
import { searchPhotos, trackDownload } from '../api/unsplashApi';
import toast from 'react-hot-toast';

export default function useUnsplash() {
    const [photos, setPhotos] = useState([]);
    const [loading, setLoading] = useState(false);

    const search = useCallback(async (query) => {
        if (!query.trim()) return;
        setLoading(true);
        try {
            const results = await searchPhotos(query);
            setPhotos(results);
        } catch (err) {
            toast.error('Failed to fetch photos');
        } finally {
            setLoading(false);
        }
    }, []);

    const selectPhoto = useCallback(async (photo, onSelect) => {
        try {
            await trackDownload(photo.downloadLink);
        } finally {
            onSelect(photo); // always proceed even if tracking fails
        }
    }, []);

    const reset = useCallback(() => {
        setPhotos([]);
    }, []);

    return { photos, loading, search, selectPhoto, reset };
}