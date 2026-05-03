'use client';
import { useState, useEffect, useRef } from 'react';
import useUnsplash from '../../hooks/useUnsplash';

export default function ImagePicker({ onSelect, onClose, accent = '#7c6ff7', slideTitle = '' }) {
    const [query, setQuery] = useState('');
    const { photos, loading, search, selectPhoto, reset } = useUnsplash();
    const inputRef = useRef(null);

    // Auto-search using slide title when opened
    useEffect(() => {
        if (slideTitle) {
            const q = slideTitle.slice(0, 60);
            setQuery(q);
            search(q);
        }
        // Focus input
        setTimeout(() => inputRef.current?.focus(), 100);
    }, [slideTitle]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (!query.trim()) return;
        search(query);
    };

    const handleSelect = (photo) => {
        selectPhoto(photo, (selected) => {
            onSelect(selected);
        });
    };

    // Close on Escape
    useEffect(() => {
        const handler = (e) => { if (e.key === 'Escape') onClose?.(); };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [onClose]);

    return (
        <div
            className="w-full rounded-2xl overflow-hidden shadow-2xl"
            style={{ background: '#12122a', border: '1px solid rgba(255,255,255,0.12)' }}
        >
            {/* Header */}
            <div
                className="flex items-center justify-between px-5 py-4 border-b"
                style={{ borderColor: 'rgba(255,255,255,0.08)' }}
            >
                <div className="flex items-center gap-2">
                    <span className="text-xl">🖼</span>
                    <div>
                        <h3 className="font-bold text-white text-sm">Search Photos</h3>
                        <p className="text-xs text-gray-400">Powered by Unsplash</p>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                >
                    ✕
                </button>
            </div>

            {/* Search bar */}
            <div className="px-5 py-4">
                <form onSubmit={handleSearch} className="flex gap-2">
                    <div className="relative flex-1">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search for images..."
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none transition-colors"
                            style={{
                                background: '#0a0a1a',
                                border: `1px solid rgba(255,255,255,0.1)`,
                            }}
                            onFocus={e => e.target.style.borderColor = accent + '88'}
                            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading || !query.trim()}
                        className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50"
                        style={{ background: accent }}
                    >
                        {loading ? '...' : 'Search'}
                    </button>
                </form>

                {/* Quick suggestions */}
                {slideTitle && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                        {generateSuggestions(slideTitle).map((s) => (
                            <button
                                key={s}
                                type="button"
                                onClick={() => { setQuery(s); search(s); }}
                                className="px-2.5 py-1 rounded-full text-xs transition-all hover:opacity-80"
                                style={{
                                    background: accent + '22',
                                    color: accent,
                                    border: `1px solid ${accent}44`
                                }}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Photo grid */}
            <div className="px-5 pb-5">
                {loading && (
                    <div className="flex items-center justify-center h-40">
                        <div
                            className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
                            style={{ borderColor: accent, borderTopColor: 'transparent' }}
                        />
                    </div>
                )}

                {!loading && photos.length > 0 && (
                    <div className="grid grid-cols-3 gap-2 max-h-80 overflow-y-auto pr-1"
                        style={{ scrollbarWidth: 'thin', scrollbarColor: accent + '44 transparent' }}
                    >
                        {photos.map(photo => (
                            <div
                                key={photo.id}
                                onClick={() => handleSelect(photo)}
                                className="relative rounded-xl overflow-hidden cursor-pointer group aspect-video"
                                style={{ background: '#0a0a1a' }}
                            >
                                <img
                                    src={photo.thumb}
                                    alt={photo.alt || query}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                                />
                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <span
                                        className="text-xs font-semibold px-2 py-1 rounded-lg"
                                        style={{ background: accent }}
                                    >
                                        Select
                                    </span>
                                </div>
                                {/* Photo credit */}
                                <div className="absolute bottom-0 left-0 right-0 px-1.5 py-1 text-[9px] text-white/60 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                                    {photo.author}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && photos.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-40 text-center">
                        <span className="text-4xl mb-3">📷</span>
                        <p className="text-sm text-gray-400">Search for photos above to get started</p>
                        <p className="text-xs text-gray-600 mt-1">Thousands of free images from Unsplash</p>
                    </div>
                )}
            </div>
        </div>
    );
}

// Generate quick-search suggestions from the slide title
function generateSuggestions(title) {
    if (!title) return [];
    const words = title
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, ' ')
        .split(' ')
        .filter(w => w.length > 3);

    const unique = [...new Set(words)].slice(0, 4);
    // Also add the full title (truncated)
    const full = title.slice(0, 30);
    return [full, ...unique].filter(Boolean).slice(0, 4);
}