import Link from "next/link";
import Image from "next/image";
import { Plus, Bell, Search, TrendingUp, Compass, Bookmark, MessageCircle, Heart, Star } from "lucide-react";
import dbConnect from "@/lib/db";
import Post from "@/models/Post";

export default async function Home() {
  await dbConnect();

  // Fetch posts for the main feed
  const posts = await Post.find({ status: 'published' })
    .sort({ createdAt: -1 })
    .limit(10)
    .lean();

  const trendingPosts = posts.slice(0, 6);
  const feedPosts = posts.slice(0); // All for now in feed

  const topics = ["Laptops", "Gaming", "Monitors", "Lenses", "Photography", "Reviews", "Tech"];

  return (
    <div className="min-h-screen bg-white">
      {/* Medium Navigation */}
      <nav className="border-b border-slate-100 py-3 px-6 sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-2xl font-black tracking-tighter text-slate-900">
              M
            </Link>
            <form action="/search" method="GET" className="hidden md:flex items-center bg-slate-50 rounded-full px-4 py-2 gap-2 border border-slate-100">
              <Search size={18} className="text-slate-400" />
              <input
                type="text"
                name="q"
                placeholder="Search"
                className="bg-transparent border-none focus:ring-0 text-sm w-48 outline-none"
              />
            </form>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/admin/posts/new" className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors text-sm">
              <Plus size={20} />
              <span>Write</span>
            </Link>
            <button className="text-slate-500 hover:text-slate-900 transition-colors">
              <Bell size={20} />
            </button>
            <Link href="/admin" className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold">
              AD
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-screen-xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Main Feed */}
          <div className="lg:col-span-8 space-y-12">

            {/* Featured Horizontal Nav */}
            <div className="flex items-center gap-6 border-b border-slate-100 pb-3 mb-8 overflow-x-auto whitespace-nowrap scrollbar-hide">
              <button className="text-sm font-medium text-slate-900 border-b border-slate-900 pb-3 -mb-[13px]">For you</button>
              <button className="text-sm font-medium text-slate-500 hover:text-slate-900 pb-3">Following</button>
              <button className="text-sm font-medium text-slate-500 hover:text-slate-900 pb-3">Camera Gear</button>
              <button className="text-sm font-medium text-slate-500 hover:text-slate-900 pb-3">Laptops</button>
            </div>

            {/* Stories Feed */}
            <div className="space-y-10">
              {feedPosts.map((post: any) => (
                <article key={post._id.toString()} className="flex flex-col md:flex-row gap-8 items-start group">
                  <div className="flex-1 order-2 md:order-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Link href={`/author/${encodeURIComponent(post.author || 'Laptoper')}`} className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[8px] font-bold font-sans hover:opacity-80 transition-opacity">
                        {(post.author || 'Laptoper').charAt(0)}
                      </Link>
                      <Link href={`/author/${encodeURIComponent(post.author || 'Laptoper')}`} className="text-xs font-medium text-slate-900 hover:underline">{post.author || 'Laptoper'}</Link>
                      <span className="text-xs text-slate-400">·</span>
                      <span className="text-xs text-slate-500">16 min read</span>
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
                      <div className="flex items-center gap-3">
                        <span className="bg-slate-100 px-2.5 py-1 rounded-full text-[11px] font-medium text-slate-600">
                          {post.category || 'Tech'}
                        </span>
                        <div className="flex text-amber-400">
                          <Star size={10} fill="currentColor" />
                          <span className="text-[10px] ml-1 font-bold text-slate-400">Member-only</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-slate-400">
                        <Bookmark size={18} className="hover:text-slate-900 cursor-pointer" />
                        <MoreHorizontal size={18} className="hover:text-slate-900 cursor-pointer" strokeWidth={1} />
                      </div>
                    </div>
                  </div>

                  {post.featuredImage?.url && (
                    <Link href={`/blog/${post.slug}`} className="w-full md:w-48 aspect-[4/3] relative rounded-sm overflow-hidden order-1 md:order-2">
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

          {/* Sidebar */}
          <aside className="lg:col-span-4 hidden lg:block">
            <div className="sticky top-28 space-y-12">

              {/* Staff Picks Area */}
              <section>
                <h3 className="text-sm font-bold text-slate-900 mb-6 uppercase tracking-wider font-sans">Staff Picks</h3>
                <div className="space-y-6">
                  {trendingPosts.slice(0, 3).map((post: any) => (
                    <div key={post._id.toString()} className="group">
                      <div className="flex items-center gap-2 mb-1">
                        <Link href={`/author/${encodeURIComponent(post.author || 'Laptoper')}`} className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center text-[6px] hover:opacity-80 transition-opacity">{(post.author || 'Laptoper').charAt(0)}</Link>
                        <Link href={`/author/${encodeURIComponent(post.author || 'Laptoper')}`} className="text-xs font-bold text-slate-900 hover:underline">{post.author || 'Laptoper'}</Link>
                      </div>
                      <Link href={`/blog/${post.slug}`}>
                        <h4 className="text-sm font-black text-slate-900 group-hover:underline leading-snug">
                          {post.title}
                        </h4>
                      </Link>
                    </div>
                  ))}
                </div>
                <button className="mt-8 text-xs font-medium text-indigo-600 hover:text-slate-900 transition-colors uppercase tracking-widest">See the full list</button>
              </section>

              {/* Recommended Topics */}
              <section>
                <h3 className="text-sm font-bold text-slate-900 mb-6 uppercase tracking-wider font-sans">Recommended topics</h3>
                <div className="flex flex-wrap gap-2">
                  {topics.map(topic => (
                    <button key={topic} className="px-4 py-2 bg-slate-100 rounded-full text-xs font-medium text-slate-800 hover:bg-slate-200 transition-colors">
                      {topic}
                    </button>
                  ))}
                </div>
                <button className="mt-6 text-xs font-medium text-indigo-600 hover:text-slate-900 transition-colors uppercase tracking-widest">See more topics</button>
              </section>

              {/* Footer Links */}
              <footer className="text-[12px] text-slate-400 flex flex-wrap gap-x-4 gap-y-2 font-medium">
                <Link href="#" className="hover:text-slate-900">Help</Link>
                <Link href="#" className="hover:text-slate-900">Status</Link>
                <Link href="#" className="hover:text-slate-900">About</Link>
                <Link href="#" className="hover:text-slate-900">Careers</Link>
                <Link href="#" className="hover:text-slate-900">Blog</Link>
                <Link href="#" className="hover:text-slate-900">Privacy</Link>
                <Link href="#" className="hover:text-slate-900">Terms</Link>
                <Link href="#" className="hover:text-slate-900">Text to speech</Link>
                <Link href="#" className="hover:text-slate-900">Teams</Link>
              </footer>

            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

function MoreHorizontal({ size, className, strokeWidth }: { size: number, className?: string, strokeWidth?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth || 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </svg>
  );
}
