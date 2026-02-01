"use client";

import { useState } from "react";
import { Search, Loader2, User, ExternalLink, X } from "lucide-react";
import Image from "next/image";

interface UnsplashImage {
    id: string;
    urls: {
        regular: string;
        small: string;
    };
    alt_description: string;
    user: {
        name: string;
        links: {
            html: string;
        };
    };
}

interface UnsplashSearchProps {
    onSelect: (image: { url: string; alt: string; attribution: { authorName: string; authorUrl: string } }) => void;
    onClose: () => void;
}

export default function UnsplashSearch({ onSelect, onClose }: UnsplashSearchProps) {
    const [query, setQuery] = useState("");
    const [images, setImages] = useState<UnsplashImage[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query) return;

        setLoading(true);
        setError("");
        try {
            const response = await fetch(`/api/unsplash/search?q=${encodeURIComponent(query)}`);
            const data = await response.json();

            if (data.error) {
                setError(data.error);
            } else {
                setImages(data.results || []);
            }
        } catch (err) {
            setError("Failed to connect to search service.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-slate-100">
                {/* Header */}
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <div>
                        <h3 className="text-xl font-black text-slate-900">Unsplash Image Search</h3>
                        <p className="text-xs text-slate-500 font-medium uppercase tracking-widest mt-1">Free high-resolution photos</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white rounded-xl text-slate-400 hover:text-slate-900 transition-all border border-transparent hover:border-slate-200"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Search Bar */}
                <div className="p-6">
                    <form onSubmit={handleSearch} className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            autoFocus
                            type="text"
                            placeholder="Search for 'Sony Camera', 'Gaming Setup', 'Lens'..."
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-indigo-600 transition-all disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="animate-spin" size={18} /> : "Search"}
                        </button>
                    </form>
                </div>

                {/* Results Grid */}
                <div className="flex-1 overflow-y-auto p-6 min-h-[300px]">
                    {error && (
                        <div className="bg-rose-50 border border-rose-100 text-rose-600 p-4 rounded-2xl text-sm font-medium flex items-center gap-3">
                            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                            {error}
                        </div>
                    )}

                    {!loading && images.length === 0 && !error && (
                        <div className="h-full flex flex-col items-center justify-center text-slate-300 py-12">
                            <ImageIcon className="w-16 h-16 mb-4 opacity-10" />
                            <p className="text-sm font-bold uppercase tracking-widest">Search for anything to begin</p>
                        </div>
                    )}

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {images.map((img) => (
                            <div
                                key={img.id}
                                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 cursor-pointer border-2 border-transparent hover:border-indigo-500 transition-all shadow-sm"
                                onClick={() => onSelect({
                                    url: img.urls.regular,
                                    alt: img.alt_description || query,
                                    attribution: {
                                        authorName: img.user.name,
                                        authorUrl: img.user.links.html
                                    }
                                })}
                            >
                                <Image
                                    src={img.urls.small}
                                    alt={img.alt_description || "Unsplash result"}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                                    <div className="flex items-center gap-2 text-white">
                                        <User size={12} className="text-indigo-400" />
                                        <span className="text-[10px] font-bold truncate">{img.user.name}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Powered by</span>
                    <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="text-[10px] font-black text-slate-600 hover:text-indigo-600 transition-colors flex items-center gap-1">
                        UNSPLASH <ExternalLink size={10} />
                    </a>
                </div>
            </div>
        </div>
    );
}

function ImageIcon({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
        >
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
    );
}
