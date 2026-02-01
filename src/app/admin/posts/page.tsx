import { Plus, Search, Filter, Edit, Trash2, Eye, Download } from "lucide-react";
import Link from "next/link";
import dbConnect from "@/lib/db";
import Post from "@/models/Post";
import DeletePostButton from "./DeleteButton";

export default async function ContentDesk() {
    await dbConnect();

    const posts = await Post.find()
        .sort({ createdAt: -1 })
        .lean();

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Content Desk</h2>
                    <p className="text-sm text-slate-500">Manage your reviews and articles</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 font-semibold hover:bg-slate-50 transition-colors">
                        <Download size={18} />
                        Export CSV
                    </button>
                    <Link href="/admin/posts/new" className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                        <Plus size={18} />
                        Write New Review
                    </Link>
                </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row gap-4 justify-between bg-slate-50/50">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search posts..."
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2 border border-slate-200 rounded-lg hover:bg-white text-slate-600"><Filter size={18} /></button>
                        <select className="bg-white border border-slate-200 rounded-lg text-sm px-3 py-2 focus:outline-none">
                            <option>All Categories</option>
                            <option>Lenses</option>
                            <option>Cameras</option>
                            <option>Tutorials</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100 italic">
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-12">#</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Article Title</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">SEO Score</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {posts.map((post: any, index: number) => (
                                <tr key={post._id.toString()} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4 text-xs font-bold text-slate-400 italic">
                                        {index + 1}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="relative w-16 h-10 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200 shadow-sm">
                                                {post.featuredImage?.url ? (
                                                    <img
                                                        src={post.featuredImage.url}
                                                        alt={post.title}
                                                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-300">
                                                        <Search size={14} />
                                                    </div>
                                                )}
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-800 line-clamp-1">{post.title}</div>
                                                <div className="text-xs text-slate-400 mt-1 italic uppercase font-medium tracking-tighter">
                                                    Created: {new Date(post.createdAt).toLocaleDateString()} • {post.author}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-[10px] font-black tracking-widest uppercase ${post.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                                            }`}>
                                            {post.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-slate-700">88</span>
                                            <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-indigo-500 w-[88%]"></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-lg uppercase tracking-wider">
                                            {post.category || "Uncategorized"}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2 isolate">
                                            <Link href={`/blog/${post.slug}`} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Eye size={18} /></Link>
                                            <Link href={`/admin/posts/edit/${post._id}`} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Edit size={18} /></Link>
                                            <DeletePostButton id={post._id.toString()} />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest italic">Showing {posts.length} entries</p>
                    <div className="flex gap-2">
                        <button className="px-4 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-slate-400 bg-white cursor-not-allowed italic">Prev</button>
                        <button className="px-4 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-slate-400 bg-white cursor-not-allowed italic">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
