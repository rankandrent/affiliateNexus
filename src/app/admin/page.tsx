import { FileText, CheckCircle, Clock } from "lucide-react";
import dbConnect from "@/lib/db";
import Post from "@/models/Post";

export default async function AdminDashboard() {
    await dbConnect();

    const totalPosts = await Post.countDocuments();
    const publishedPosts = await Post.countDocuments({ status: 'published' });
    const draftPosts = await Post.countDocuments({ status: 'draft' });

    const recentPosts = await Post.find()
        .sort({ createdAt: -1 })
        .limit(5);

    const stats = [
        { name: "Total Posts", value: totalPosts.toString(), icon: FileText, color: "bg-blue-500" },
        { name: "Published", value: publishedPosts.toString(), icon: CheckCircle, color: "bg-emerald-500" },
        { name: "Drafts", value: draftPosts.toString(), icon: Clock, color: "bg-amber-500" },
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="p-6 rounded-xl border border-slate-100 bg-slate-50 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">{stat.name}</p>
                                <h3 className="text-3xl font-bold text-slate-800 mt-1">{stat.value}</h3>
                            </div>
                            <div className={`p-3 rounded-xl ${stat.color} text-white`}>
                                <stat.icon size={24} />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center text-xs font-medium text-emerald-600">
                            <span className="mr-1">↑ Just Updated</span>
                            <span className="text-slate-400 font-normal ml-1">Migration complete</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 border-t border-slate-100 pt-8">
                <h4 className="text-lg font-bold text-slate-800 mb-4">Recently Migrated Articles</h4>
                <div className="space-y-4">
                    {recentPosts.map((post) => (
                        <div key={post._id.toString()} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-lg hover:border-indigo-100 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-800">{post.title}</p>
                                    <p className="text-xs text-slate-400 mt-0.5 italic">/{post.slug}</p>
                                    <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold tracking-tighter">
                                        {new Date(post.createdAt).toLocaleDateString()} by {post.author}
                                    </p>
                                </div>
                            </div>
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${post.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                                }`}>
                                {post.status}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
