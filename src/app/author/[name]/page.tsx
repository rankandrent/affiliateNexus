import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MoreHorizontal, Mail, Bookmark, Star } from 'lucide-react';
import dbConnect from '@/lib/db';
import Post from '@/models/Post';
import { notFound } from 'next/navigation';

interface PageProps {
    params: Promise<{ name: string }>;
}

export default async function AuthorProfile({ params }: PageProps) {
    const { name } = await params;
    const authorName = decodeURIComponent(name);

    await dbConnect();

    // Fetch posts by this author
    const posts = await Post.find({
        author: authorName,
        status: 'published'
    }).sort({ createdAt: -1 }).lean();

    if (posts.length === 0) {
        // Technically we might want to check if the author exists even if they have no posts
        // but for this migration, authors are defined by their posts.
        // notFound(); 
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Minimalist Navigation */}
            <nav className="border-b border-slate-100 py-3 px-6 sticky top-0 bg-white/80 backdrop-blur-md z-50">
                <div className="max-w-screen-xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="text-2xl font-black tracking-tighter text-slate-900">
                            M
                        </Link>
                    </div>

                    <div className="flex items-center gap-6">
                        <Link href="/admin/posts/new" className="text-slate-500 hover:text-slate-900 transition-colors text-sm">Write</Link>
                        <Link href="/admin" className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold">
                            AD
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="max-w-screen-xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                    {/* Main Content: Article Feed */}
                    <div className="lg:col-span-8">
                        <div className="mb-10">
                            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-8">{authorName}</h1>

                            {/* Tabs */}
                            <div className="flex items-center gap-8 border-b border-slate-100 pb-px">
                                <button className="text-sm font-medium text-slate-900 border-b border-slate-900 pb-4 -mb-px">Home</button>
                                <button className="text-sm font-medium text-slate-500 hover:text-slate-900 pb-4">Lists</button>
                                <button className="text-sm font-medium text-slate-500 hover:text-slate-900 pb-4">About</button>
                            </div>
                        </div>

                        {/* Story Feed */}
                        <div className="space-y-12">
                            {posts.map((post: any) => (
                                <article key={post._id.toString()} className="flex flex-col md:flex-row gap-8 items-start group">
                                    <div className="flex-1 order-2 md:order-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-5 h-5 rounded-full bg-amber-400 text-white flex items-center justify-center text-[8px] font-bold">
                                                {authorName.charAt(0)}
                                            </div>
                                            <span className="text-xs font-medium text-slate-900">{authorName}</span>
                                        </div>

                                        <Link href={`/blog/${post.slug}`}>
                                            <h2 className="text-xl md:text-2xl font-black text-slate-900 leading-tight mb-2 group-hover:text-slate-600 transition-colors">
                                                {post.title}
                                            </h2>
                                            <p className="text-slate-500 text-base line-clamp-2 md:line-clamp-3 mb-4 font-serif">
                                                {post.seo?.metaDescription || "Click to read our deep-dive review."}
                                            </p>
                                        </Link>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3 text-xs text-slate-500">
                                                <span>{new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                                <span>·</span>
                                                <span>16 min read</span>
                                                <span className="bg-slate-100 px-2 py-0.5 rounded-full text-slate-600 ml-2">
                                                    {post.category || 'Tech'}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-4 text-slate-400">
                                                <Bookmark size={18} className="hover:text-slate-900 cursor-pointer" />
                                                <MoreHorizontal size={18} className="hover:text-slate-900 cursor-pointer" strokeWidth={1} />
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
                            ))}
                        </div>
                    </div>

                    {/* Sidebar: Author Info */}
                    <aside className="lg:col-span-4 hidden lg:block border-l border-slate-100 pl-12 h-fit sticky top-28">
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <div className="w-20 h-20 rounded-full bg-amber-400 text-white flex items-center justify-center text-4xl font-black shadow-sm overflow-hidden">
                                    {authorName.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-slate-900">{authorName}</h3>
                                </div>
                                {authorName === "Laptoper" ? (
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2 text-indigo-600">
                                            <Star size={16} fill="currentColor" />
                                            <span className="text-xs font-bold uppercase tracking-widest">Hardware Authority</span>
                                        </div>
                                        <p className="text-sm text-slate-600 leading-relaxed">
                                            Umar (aka Laptoper) is a dedicated tech hardware analyst with over a decade of experience in PC architecture and mobile computing. Known for smelling new hardware and unboxing the future, he provides the most technical yet accessible laptop reviews on the web.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2 text-indigo-600">
                                            <Star size={16} fill="currentColor" />
                                            <span className="text-xs font-bold uppercase tracking-widest">Photography Expert</span>
                                        </div>
                                        <p className="text-sm text-slate-600 leading-relaxed">
                                            Sharon Advik is a professional gear reviewer specializing in high-end lenses and camera systems. Her deep-dive technical breakdowns have been trusted by millions of photographers globally to make informed equipment decisions.
                                        </p>
                                    </div>
                                )}
                                <div className="flex items-center gap-4">
                                    <button className="bg-slate-900 text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-slate-800 transition-colors">Follow</button>
                                    <button className="p-2 border border-slate-200 rounded-full text-slate-500 hover:text-slate-900 hover:border-slate-900 transition-colors">
                                        <Mail size={18} />
                                    </button>
                                </div>
                            </div>

                            <section>
                                <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider font-sans">Following</h3>
                                <div className="space-y-4">
                                    {["Authors Retreat", "Raven", "Mayur Solanki", "Bernice Lowder"].map(follow => (
                                        <div key={follow} className="flex items-center gap-3">
                                            <div className="w-5 h-5 rounded-full bg-slate-100"></div>
                                            <span className="text-xs font-bold text-slate-900">{follow}</span>
                                        </div>
                                    ))}
                                </div>
                                <button className="mt-4 text-xs font-medium text-indigo-600 hover:text-slate-900 transition-colors">See all (379)</button>
                            </section>
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
}

