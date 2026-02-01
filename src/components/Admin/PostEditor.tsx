"use client";

import { useState, useEffect } from "react";
import {
    Save,
    Eye,
    Settings2,
    Image as ImageIcon,
    CheckCircle,
    AlertCircle,
    BarChart2,
    ArrowLeft
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { savePost } from "@/app/admin/actions";
import Link from "next/link";
import { useRouter } from "next/navigation";
import UnsplashSearch from "./UnsplashSearch";

interface PostEditorProps {
    initialData?: any;
    id?: string;
}

export default function PostEditor({ initialData, id }: PostEditorProps) {
    const router = useRouter();
    const [title, setTitle] = useState(initialData?.title || "");
    const [content, setContent] = useState(initialData?.content || "");
    const [status, setStatus] = useState(initialData?.status || "draft");
    const [category, setCategory] = useState(initialData?.category || "Lenses");
    const [featuredImage, setFeaturedImage] = useState(initialData?.featuredImage || {
        url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
        alt: initialData?.title || ""
    });
    const [showUnsplash, setShowUnsplash] = useState(false);
    const [seoScore, setSeoScore] = useState(0);
    const [isSaving, setIsSaving] = useState(false);

    // Simple SEO Scoring logic
    useEffect(() => {
        let score = 0;
        if (title.length >= 40 && title.length <= 60) score += 30;
        if (content.length > 500) score += 20;
        if (content.toLowerCase().includes(title.toLowerCase().split(" ")[0])) score += 20;
        if (content.includes("![")) score += 15;
        if (content.includes("[") && content.includes("]")) score += 15;
        setSeoScore(score);
    }, [title, content]);

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const formData = {
                title,
                content,
                status,
                category,
                featuredImage,
                seo: initialData?.seo || {
                    metaTitle: `${title} | AllBestOfLens`,
                    metaDescription: content.substring(0, 160),
                    focusKeyword: title.split(' ')[0]
                },
                author: initialData?.author || 'Sharon Advik',
                affiliateLinks: initialData?.affiliateLinks || []
            };
            const result = await savePost(formData, id);
            if (result.success) {
                router.push("/admin/posts");
                router.refresh();
            } else {
                alert(`Error: ${result.error}`);
            }
        } catch (error) {
            console.error("Failed to save post:", error);
            alert("Unexpected error saving post. Check console.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-12rem)]">
            {/* Editor Header */}
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-100">
                <div className="flex items-center gap-4 flex-1">
                    <Link href="/admin/posts" className="p-2 hover:bg-slate-50 rounded-lg text-slate-400">
                        <ArrowLeft size={20} />
                    </Link>
                    <input
                        type="text"
                        placeholder="Enter post title..."
                        className="w-full text-3xl font-black text-slate-900 border-none p-0 focus:outline-none placeholder:text-slate-200 bg-transparent"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-3">
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value as any)}
                        className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-slate-600 outline-none focus:border-indigo-500"
                    >
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                    </select>

                    {id && initialData?.slug && (
                        <a
                            href={`/blog/${initialData.slug}`}
                            target="_blank"
                            className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-all border border-slate-200"
                        >
                            <Eye size={18} />
                            View
                        </a>
                    )}

                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-slate-900 transition-all shadow-lg shadow-indigo-100 disabled:opacity-50"
                    >
                        <Save size={18} />
                        {isSaving ? "Saving..." : id ? "Update Post" : "Save Post"}
                    </button>
                </div>
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-hidden">
                {/* Editor Pane */}
                <div className="lg:col-span-7 flex flex-col h-full overflow-hidden bg-slate-50 rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-center justify-between mb-2 px-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Markdown Editor</span>
                        <div className="flex items-center gap-4">
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="bg-transparent text-[10px] font-bold uppercase tracking-widest text-indigo-600 outline-none"
                            >
                                <option>Lenses</option>
                                <option>Cameras</option>
                                <option>Monitors</option>
                                <option>Gaming</option>
                                <option>Tutorials</option>
                            </select>
                            <button
                                onClick={() => setShowUnsplash(true)}
                                className="p-1.5 text-slate-400 hover:text-indigo-600 rounded flex items-center gap-1 bg-slate-100 hover:bg-white transition-all text-[9px] font-black"
                            >
                                <ImageIcon size={14} /> UNSPLASH
                            </button>
                        </div>
                    </div>
                    <textarea
                        className="flex-1 w-full bg-transparent border-none p-4 focus:outline-none font-mono text-sm leading-relaxed text-slate-700 resize-none overflow-y-auto"
                        placeholder="Start writing your photography review in Markdown..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />
                </div>

                {/* Preview & SEO Pane */}
                <div className="lg:col-span-5 flex flex-col h-full overflow-hidden">
                    {/* SEO Indicator */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                <BarChart2 size={18} className="text-indigo-600" /> SEO Strength
                            </h4>
                            <span className={`text-lg font-black ${seoScore > 80 ? 'text-emerald-600' : seoScore > 50 ? 'text-amber-600' : 'text-rose-600'
                                }`}>{seoScore}/100</span>
                        </div>

                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-6">
                            <div
                                className={`h-full transition-all duration-500 ${seoScore > 80 ? 'bg-emerald-500' : seoScore > 50 ? 'bg-amber-500' : 'bg-rose-500'
                                    }`}
                                style={{ width: `${seoScore}%` }}
                            ></div>
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-xs">
                                {title.length >= 40 && title.length <= 60
                                    ? <CheckCircle size={14} className="text-emerald-500" />
                                    : <AlertCircle size={14} className="text-slate-300" />
                                }
                                <span className={title.length >= 40 && title.length <= 60 ? 'text-slate-700' : 'text-slate-400'}>
                                    Title optimization (40-60 chars)
                                </span>
                            </div>
                            <div className="flex items-center gap-3 text-xs">
                                {content.length > 500
                                    ? <CheckCircle size={14} className="text-emerald-500" />
                                    : <AlertCircle size={14} className="text-slate-300" />
                                }
                                <span className={content.length > 500 ? 'text-slate-700' : 'text-slate-400'}>
                                    Minimum 500 words for depth
                                </span>
                            </div>
                            <div className="flex items-center gap-3 text-xs">
                                {content.includes("![")
                                    ? <CheckCircle size={14} className="text-emerald-500" />
                                    : <AlertCircle size={14} className="text-slate-300" />
                                }
                                <span className={content.includes("![") ? 'text-slate-700' : 'text-slate-400'}>
                                    Include at least one high-quality image
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Live Preview */}
                    <div className="flex-1 bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col shadow-sm">
                        <div className="bg-slate-50 border-b border-slate-100 p-3 flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                <Eye size={12} /> Live Preview
                            </span>
                        </div>
                        <div className="flex-1 overflow-y-auto p-6 prose prose-sm prose-slate max-w-none">
                            {featuredImage.url && (
                                <div className="mb-8">
                                    <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden shadow-lg mb-2">
                                        <img
                                            src={featuredImage.url}
                                            alt={featuredImage.alt}
                                            className="object-cover w-full h-full"
                                        />
                                    </div>
                                    {featuredImage.attribution && (
                                        <p className="text-[10px] text-center text-slate-400 italic">
                                            Photo by <a href={featuredImage.attribution.authorUrl} target="_blank" className="underline hover:text-indigo-600">{featuredImage.attribution.authorName}</a> on <a href="https://unsplash.com" target="_blank" className="underline hover:text-indigo-600">Unsplash</a>
                                        </p>
                                    )}
                                </div>
                            )}
                            <h1 className="border-b-2 border-slate-100 pb-4 mb-4">{title || "Post Preview"}</h1>
                            <ReactMarkdown>{content}</ReactMarkdown>
                        </div>
                    </div>
                </div>
            </div>

            {showUnsplash && (
                <UnsplashSearch
                    onClose={() => setShowUnsplash(false)}
                    onSelect={(img) => {
                        setFeaturedImage(img);
                        setShowUnsplash(false);
                    }}
                />
            )}
        </div>
    );
}
