import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    Bookmark,
    MessageCircle,
    Share,
    MoreHorizontal,
    PlayCircle,
    Heart
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import dbConnect from '@/lib/db';
import Post from '@/models/Post';
import Author from '@/models/Author';
import JsonLd from '@/components/SEO/JsonLd';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    await dbConnect();

    // Exact match or legacy hash match
    let post = await Post.findOne({ slug }).lean();
    if (!post && /-[a-f0-9]{12}$/.test(slug)) {
        const cleanSlug = slug.replace(/-[a-f0-9]{12}$/, '');
        post = await Post.findOne({ slug: cleanSlug }).lean();
    }

    if (!post) return {};

    const metaTitle = post.seo?.metaTitle || post.title;

    // Auto-generate meta description if missing: get first 160 chars of first paragraph
    let metaDescription = post.seo?.metaDescription;
    if (!metaDescription) {
        const firstParagraph = post.content
            .split('\n')
            .map(p => p.trim())
            .find(p => p.length > 50 && !p.startsWith('#') && !p.startsWith('![')) || "";

        metaDescription = firstParagraph
            .replace(/[#*`\[\]]/g, '') // Basic markdown cleanup
            .substring(0, 160)
            .trim();

        if (!metaDescription) {
            metaDescription = "Expert photography gear reviews and tech hardware analysis.";
        }
    }
    const imageUrl = post.featuredImage?.url;

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

    return {
        title: metaTitle,
        description: metaDescription,
        alternates: {
            canonical: `${baseUrl}/blog/${post.slug}`,
        },
        openGraph: {
            title: metaTitle,
            description: metaDescription,
            url: `${baseUrl}/blog/${post.slug}`,
            siteName: 'AllBestOfLens',
            images: imageUrl ? [{ url: imageUrl }] : [],
            type: 'article',
            publishedTime: post.createdAt?.toString(),
            authors: [post.author === "Laptoper" ? "Laptoper" : "Sharon Advik"],
        },
        twitter: {
            card: 'summary_large_image',
            title: metaTitle,
            description: metaDescription,
            images: imageUrl ? [imageUrl] : [],
        },
    };
}

export default async function ReviewPage({ params }: PageProps) {
    const { slug } = await params;

    await dbConnect();
    // Try exact match first
    let post = await Post.findOne({ slug }).lean();

    // If not found, check if it's a legacy hashed slug (12 chars at end)
    if (!post && /-[a-f0-9]{12}$/.test(slug)) {
        const cleanSlug = slug.replace(/-[a-f0-9]{12}$/, '');
        post = await Post.findOne({ slug: cleanSlug }).lean();
    }

    if (!post) {
        notFound();
    }

    // Fetch dynamic author data for EEAT
    const authorData = await Author.findOne({ name: post.author }).lean();

    const publishDate = new Date(post.createdAt || Date.now()).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    const authorDisplay = post.author || 'Laptoper';

    // Fetch related posts in the same category
    const relatedPosts = await Post.find({
        category: post.category,
        _id: { $ne: post._id },
        status: 'published'
    }).limit(3).lean();

    return (
        <article className="max-w-screen-xl mx-auto px-4 md:px-0 flex flex-col items-center py-16">
            <JsonLd post={post as any} author={authorData} type="Both" />

            {/* Medium Article Header */}
            <header className="max-w-[800px] w-full mb-12">
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-[1.1] mb-3 tracking-tight font-sans">
                    {post.title}
                </h1>
                {post.seo?.metaDescription && post.seo.metaDescription.split('|')[0].trim() !== post.title.trim() && (
                    <p className="text-xl md:text-2xl text-slate-500 font-medium mb-8 leading-snug">
                        {post.seo.metaDescription.split('|')[0].trim()}
                    </p>
                )}

                {/* Author Info Area */}
                <div className="flex items-center gap-4 mb-8">
                    <Link href={`/author/${authorData?.slug || encodeURIComponent(authorDisplay)}`} className="w-12 h-12 rounded-full border border-slate-100 shadow-sm overflow-hidden bg-slate-100 flex items-center justify-center text-slate-400 font-bold text-xs uppercase hover:opacity-80 transition-opacity">
                        {authorData?.image ? (
                            <img src={authorData.image} alt={authorData.name} className="w-full h-full object-cover" />
                        ) : (
                            authorDisplay.charAt(0)
                        )}
                    </Link>
                    <div className="flex flex-col text-[14px]">
                        <div className="flex items-center gap-2">
                            <Link href={`/author/${authorData?.slug || encodeURIComponent(authorDisplay)}`} className="font-medium text-slate-900 hover:underline underline-offset-2">{authorData?.name || authorDisplay}</Link>
                            <span className="text-slate-400">·</span>
                            <button className="text-indigo-600 font-medium hover:text-slate-900 transition-colors">Follow</button>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-500">
                            <span>16 min read</span>
                            <span>·</span>
                            <span>{publishDate}</span>
                        </div>
                    </div>
                </div>

                {/* Medium Action Bar */}
                <div className="border-y border-slate-100 py-3 flex items-center justify-between mb-12">
                    <div className="flex items-center gap-6">
                        <button className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-colors">
                            <Heart size={20} strokeWidth={1.5} />
                            <span className="text-sm">24k</span>
                        </button>
                        <button className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-colors">
                            <MessageCircle size={20} strokeWidth={1.5} />
                            <span className="text-sm">182</span>
                        </button>
                    </div>
                    <div className="flex items-center gap-6">
                        <button className="text-slate-500 hover:text-slate-900 transition-colors"><Bookmark size={20} strokeWidth={1.5} /></button>
                        <button className="text-slate-500 hover:text-slate-900 transition-colors"><PlayCircle size={20} strokeWidth={1.5} /></button>
                        <button className="text-slate-500 hover:text-slate-900 transition-colors"><Share size={20} strokeWidth={1.5} /></button>
                        <button className="text-slate-500 hover:text-slate-900 transition-colors"><MoreHorizontal size={20} strokeWidth={1.5} /></button>
                    </div>
                </div>
            </header>

            {/* Featured Image - Medium style width */}
            {post.featuredImage?.url && (
                <div className="max-w-[1200px] w-full mb-12">
                    <div className="relative aspect-[16/9] w-full rounded-sm overflow-hidden">
                        <Image
                            src={post.featuredImage.url}
                            alt={post.featuredImage.alt || post.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                    {(post.featuredImage.attribution || post.featuredImage.alt) && (
                        <div className="text-center mt-3">
                            {post.featuredImage.attribution ? (
                                <p className="text-sm text-slate-500 font-serif italic">
                                    Photo by <a href={`${post.featuredImage.attribution.authorUrl}?utm_source=allbestoflens&utm_medium=referral`} target="_blank" className="underline hover:text-slate-900">{post.featuredImage.attribution.authorName}</a> on <a href="https://unsplash.com/?utm_source=allbestoflens&utm_medium=referral" target="_blank" className="underline hover:text-slate-900">Unsplash</a>
                                </p>
                            ) : (
                                <p className="text-sm text-slate-500 font-serif italic">
                                    {post.featuredImage.alt}
                                </p>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* Main Content Area */}
            <div className="max-w-[800px] w-full">
                <div className="prose prose-slate prose-lg max-w-none 
                    prose-headings:text-slate-900 prose-headings:font-black prose-headings:tracking-tight prose-headings:font-sans
                    prose-p:text-slate-800 prose-p:leading-[1.6] prose-p:font-serif prose-p:text-[21px] prose-p:mb-8
                    prose-a:text-slate-900 prose-a:underline prose-a:underline-offset-4 decoration-slate-300 hover:decoration-slate-900
                    prose-blockquote:border-l-[3px] prose-blockquote:border-slate-900 prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-[21px] prose-blockquote:text-slate-600 prose-blockquote:font-serif
                    prose-img:rounded-sm prose-img:mt-12 prose-img:mb-4
                    prose-li:font-serif prose-li:text-[21px] prose-li:text-slate-800
                    prose-strong:font-black">
                    <ReactMarkdown
                        components={{
                            a: ({ node, ...props }) => {
                                let href = props.href || '';
                                if (href.includes('medium.com')) {
                                    // Non-greedy capture for slug, followed by optional hash
                                    const match = href.match(/medium\.com\/(@[\w\.]+|[\w\-]+)\/([\w\-]+?)(-[a-f0-9]{10,12})?(?=[ \n\)]|$)/);
                                    if (match && match[2]) {
                                        href = `/blog/${match[2]}`;
                                    }
                                }
                                return <a {...props} href={href} />;
                            },
                            // Ensure only one H1 per page (the title)
                            h1: ({ node, ...props }) => {
                                if (props.children === post.title) return null;
                                return <h2 className="text-3xl font-black mt-12 mb-6" {...props} />;
                            },
                            h2: ({ node, ...props }) => {
                                if (props.children === post.title) return null;
                                return <h2 className="text-3xl font-black mt-12 mb-6" {...props} />;
                            },
                            h3: ({ node, ...props }) => {
                                if (props.children === post.title) return null;
                                return <h3 className="text-2xl font-bold mt-10 mb-4" {...props} />;
                            },
                            h4: ({ node, ...props }) => {
                                if (props.children === post.title) return null;
                                return <h2 className="text-3xl font-black mt-12 mb-6 border-b border-slate-100 pb-2" {...props} />;
                            },
                        }}
                    >
                        {post.content}
                    </ReactMarkdown>
                </div>

                {/* Tags Pill Section */}
                <div className="flex flex-wrap gap-2 mt-12 mb-16">
                    {post.tags?.map((tag: string) => (
                        <Link key={tag} href={`/tag/${tag}`} className="px-4 py-2 bg-slate-100 rounded-full text-sm font-medium text-slate-800 hover:bg-slate-200 transition-colors">
                            {tag}
                        </Link>
                    ))}
                    {!post.tags?.length && ["Tech", "Reviews", "Hardware"].map(tag => (
                        <span key={tag} className="px-4 py-2 bg-slate-100 rounded-full text-sm font-medium text-slate-800">
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Affiliate Disclosure Box - Medium Style */}
                <div className="border-l-[3px] border-slate-900 bg-slate-50 p-8 mb-16 italic font-serif text-slate-700 text-[18px]">
                    <p>
                        <strong>Amazon Affiliate Disclosure:</strong> {authorDisplay} participates in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.
                    </p>
                </div>

                {/* Medium Style Action Bar (Action Area Before Footer) */}
                <div className="flex items-center justify-between mb-16 px-2">
                    <div className="flex items-center gap-6">
                        <button className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-colors">
                            <Heart size={20} strokeWidth={1.5} />
                            <span className="text-sm">24k</span>
                        </button>
                        <button className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-colors">
                            <MessageCircle size={20} strokeWidth={1.5} />
                            <span className="text-sm">182</span>
                        </button>
                    </div>
                    <div className="flex items-center gap-6">
                        <button className="text-slate-500 hover:text-slate-900 transition-colors"><Bookmark size={20} strokeWidth={1.5} /></button>
                        <button className="text-slate-500 hover:text-slate-900 transition-colors"><Share size={20} strokeWidth={1.5} /></button>
                        <button className="text-slate-500 hover:text-slate-900 transition-colors"><MoreHorizontal size={20} strokeWidth={1.5} /></button>
                    </div>
                </div>

                {/* Author Box at End of Article */}
                <div className="border-t border-slate-100 pt-12 mt-12 mb-24">
                    <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-2xl font-black shadow-sm overflow-hidden border border-slate-100">
                                {authorData?.image ? (
                                    <img src={authorData.image} alt={authorData.name} className="w-full h-full object-cover" />
                                ) : (
                                    authorDisplay.charAt(0)
                                )}
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 mb-1">Written by {authorData?.name || authorDisplay}</h3>
                                <p className="text-sm text-indigo-500 font-bold uppercase tracking-wider">{authorData?.jobTitle || "Expert Reviewer"}</p>
                            </div>
                        </div>
                        <button className="bg-slate-900 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-colors">Follow</button>
                    </div>
                    <p className="text-base text-slate-500 mt-6 leading-relaxed max-w-2xl font-medium">
                        {authorData?.description || authorData?.bio || (
                            authorDisplay === "Laptoper"
                                ? "Hi, Umar here! I love touching laptops, unboxing them, and even smelling them! Maybe if I had enough money I would have bought every laptop in existence! ;)"
                                : "Professional gear reviewer. My technical breakdowns are trusted by millions of photographers globally to make informed equipment decisions."
                        )}
                    </p>
                </div>
            </div>

            {/* Related Posts Section (Medium Style) */}
            <div className="w-full bg-slate-50 py-24 mt-24">
                <div className="max-w-screen-xl mx-auto px-6">
                    <h3 className="text-2xl font-black text-slate-900 mb-12">More from {post.category || 'AllBestOfLens'}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {relatedPosts.map((rPost: any) => (
                            <Link key={rPost._id.toString()} href={`/blog/${rPost.slug}`} className="group space-y-4">
                                <div className="aspect-[16/9] relative rounded-sm overflow-hidden bg-slate-200">
                                    {rPost.featuredImage?.url && (
                                        <Image
                                            src={rPost.featuredImage.url}
                                            alt={rPost.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center text-[6px]">
                                            {(rPost.author || 'Sharon').charAt(0)}
                                        </div>
                                        <span className="text-xs font-bold text-slate-900">{rPost.author || 'Sharon Advik'}</span>
                                    </div>
                                    <h4 className="text-xl font-black text-slate-900 leading-tight group-hover:underline">
                                        {rPost.title}
                                    </h4>
                                    <p className="text-sm text-slate-500 line-clamp-2 font-medium">
                                        {rPost.seo?.metaDescription || "Read the full review for more details."}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer Divider */}
            <div className="w-full h-px bg-slate-100 mb-24 max-w-screen-xl mx-auto"></div>
        </article>
    );
}

