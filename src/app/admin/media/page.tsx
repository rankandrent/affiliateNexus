import { Upload, Image as ImageIcon, Search, Filter } from "lucide-react";

export default function MediaManager() {
    const media = [
        { id: 1, name: "sony-50mm-gm.webp", size: "142 KB", type: "WebP", date: "Feb 1, 2026", url: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?q=80&w=400" },
        { id: 2, name: "canon-r5-body.webp", size: "285 KB", type: "WebP", date: "Jan 30, 2026", url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=400" },
        { id: 3, name: "sharon-portrait.webp", size: "88 KB", type: "WebP", date: "Jan 25, 2026", url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400" },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h3 className="text-xl font-bold text-slate-800">Media Manager</h3>
                    <p className="text-sm text-slate-500">Auto-converting all uploads to WebP for Google PageSpeed.</p>
                </div>
                <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-slate-900 transition-colors shadow-lg shadow-indigo-100">
                    <Upload size={18} />
                    Upload Assets
                </button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 mb-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search media..."
                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                    />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600">
                    <Filter size={16} />
                    Filter
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {media.map((item) => (
                    <div key={item.id} className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300">
                        <div className="relative aspect-square bg-slate-50 overflow-hidden">
                            <img src={item.url} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                <button className="p-2 bg-white text-slate-900 rounded-lg shadow-sm hover:bg-indigo-600 hover:text-white transition-colors">
                                    <ImageIcon size={16} />
                                </button>
                            </div>
                            <div className="absolute top-2 right-2 px-2 py-1 bg-emerald-500 text-white text-[8px] font-black uppercase rounded shadow-sm">
                                High Speed WebP
                            </div>
                        </div>
                        <div className="p-3">
                            <p className="text-xs font-bold text-slate-800 truncate mb-1">{item.name}</p>
                            <div className="flex justify-between items-center text-[10px] text-slate-400">
                                <span>{item.size}</span>
                                <span>{item.date}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
