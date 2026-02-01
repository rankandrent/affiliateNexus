import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Bookmark, MoreHorizontal } from 'lucide-react';
import dbConnect from '@/lib/db';
import Post from '@/models/Post';

interface SearchPageProps {
    searchParams: Promise<{ q?: string }>;
}

export default async function SearchResults({ searchParams }: SearchPageProps) {
    const { q } = await searchParams;
    const query = q || '';

    await dbConnect();

    let posts: any[] = [];
    if (query) {
        posts = await Post.find({
            status: 'published',
            $or: [
                { title: { $regex: query, $options: 'i' } },
                { 'seo.metaDescription': { $regex: query, $options: 'i' } },
                { content: { $regex: query, $options: 'i' } },
                { category: { $regex: query, $options: 'i' } }
            ]
        }).sort({ createdAt: -1 }).limit(20).lean();
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Minimal Nav */}
            <nav className="border-b border-slate-100 py-3 px-6 sticky top-0 bg-white/80 backdrop-blur-md z-50">
                <div className="max-w-screen-xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="text-2xl font-black tracking-tighter text-slate-900">
                            M
                        </Link>
                        <form action="/search" method="GET" className="flex items-center bg-slate-50 rounded-full px-4 py-2 gap-2 border border-slate-100">
                            <Search size={18} className="text-slate-400" />
                            <input
                                type="text"
                                name="q"
                                defaultValue={query}
                                placeholder="Search AllBestOfLens"
                                className="bg-transparent border-none focus:ring-0 text-sm w-48 md:w-64 outline-none"
                            />
                        </form>
                    </div>
                </div>
            </nav>

            <main className="max-w-screen-md mx-auto px-6 py-12">
                <div className="mb-12 border-b border-slate-100 pb-8">
                    <h1 className="text-4xl font-black text-slate-900 mb-2">
                        {query ? `Results for "${query}"` : "Search"}
                    </h1>
                    <p className="text-slate-500 font-medium">{posts.length} stories found</p>
                </div>

                <div className="space-y-12">
                    {posts.length > 0 ? (
                        posts.map((post: any) => (
                            <article key={post._id.toString()} className="flex flex-col md:flex-row gap-8 items-start group">
                                <div className="flex-1 order-2 md:order-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-5 h-5 rounded-full bg-amber-400 text-white flex items-center justify-center text-[8px] font-bold">
                                            {(post.author || 'S').charAt(0)}
                                        </div>
                                        <span className="text-xs font-medium text-slate-900">{post.author || 'Sharon Advik'}</span>
                                    </div>

                                    <Link href={`/blog/${post.slug}`}>
                                        <h2 className="text-xl md:text-2xl font-black text-slate-900 leading-tight mb-2 group-hover:text-slate-600 transition-colors">
                                            {post.title}
                                        </h2>
                                        <p className="text-slate-500 text-base line-clamp-2 mb-4 font-serif">
                                            {post.seo?.metaDescription || "Click to read our deep-dive review."}
                                        </p>
                                    </Link>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3 text-xs text-slate-500">
                                            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                                            <span>·</span>
                                            <span>16 min read</span>
                                            <span className="bg-slate-100 px-2 py-0.5 rounded-full text-slate-600 ml-2">
                                                {post.category || 'Tech'}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-4 text-slate-400">
                                            <Bookmark size={18} className="hover:text-slate-900 cursor-pointer" />
                                            <MoreHorizontal size={18} className="hover:text-slate-900 cursor-pointer" />
                                        </div>
                                    </div>
                                </div>

                                {post.featuredImage?.url && (
                                    <Link href={`/blog/${post.slug}`} className="w-full md:w-32 aspect-[4/3] relative rounded-sm overflow-hidden order-1 md:order-2">
                                        <Image
                                            src={post.featuredImage.url}
                                            alt={post.title}
                                            fill
                                            className="object-cover"
                                        />
                                    </Link>
                                )}
                            </article>
                        ))
                    ) : (
                        query && (
                            <div className="text-center py-24 bg-slate-50 rounded-lg">
                                <p className="text-slate-500 font-medium">No stories matched your search.</p>
                                <Link href="/" className="text-indigo-600 mt-4 inline-block hover:underline">Return Home</Link>
                            </div>
                        )
                    )}
                </div>
            </main>
        </div>
    );
}
