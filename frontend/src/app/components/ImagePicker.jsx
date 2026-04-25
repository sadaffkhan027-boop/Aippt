import { useState } from 'react';
import useUnsplash from '../hooks/useUnsplash';

export default function ImagePicker({ onSelect, onClose }) {
    const [query, setQuery] = useState('');
    const { photos, loading, search, selectPhoto } = useUnsplash();

    const handleSearch = (e) => {
        e.preventDefault();
        search(query);
    };

    const handleSelect = (photo) => {
        selectPhoto(photo, onSelect);
        onClose?.();
    };

    return (
        <div className="image-picker-modal">
            <div className="picker-header">
                <h3>Search Photos</h3>
                <button onClick={onClose}>✕</button>
            </div>

            <form onSubmit={handleSearch} className="picker-search">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. technology, nature, business..."
                    autoFocus
                />
                <button type="submit" disabled={loading}>
                    {loading ? 'Searching...' : 'Search'}
                </button>
            </form>

            {photos.length > 0 && (
                <div className="photo-grid">
                    {photos.map(photo => (
                        <div
                            key={photo.id}
                            className="photo-card"
                            onClick={() => handleSelect(photo)}
                        >
                            <img src={photo.thumb} alt={photo.alt || query} />
                            <p className="photo-credit">
                                
                                    href={photo.authorLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={e => e.stopPropagation()}
                                <a>
                                    {photo.author}
                                </a>
                            </p>
                        </div>
                    ))}
                </div>
            )}

            {!loading && photos.length === 0 && (
                <p className="picker-empty">Search for photos above to get started</p>
            )}
        </div>
    );
}