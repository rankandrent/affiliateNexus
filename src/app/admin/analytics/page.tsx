import { BarChart3, TrendingUp, Users, Eye, Target } from "lucide-react";

export default function AnalyticsPage() {
    const stats = [
        { name: "Total Views", value: "24.5K", change: "+12.5%", icon: Eye, color: "bg-blue-500" },
        { name: "Unique Visitors", value: "8,200", change: "+5.2%", icon: Users, color: "bg-indigo-500" },
        { name: "Avg. Read Time", value: "4m 12s", change: "-2.1%", icon: Target, color: "bg-emerald-500" },
    ];

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Analytics Overview</h2>
                    <p className="text-sm text-slate-500">Track your content performance and audience engagement</p>
                </div>
                <div className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-sm font-bold border border-indigo-100 italic">
                    Live Data Simulation
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 ${stat.color} text-white rounded-xl shadow-lg ring-4 ring-slate-50`}>
                                <stat.icon size={22} />
                            </div>
                            <span className={`text-xs font-black px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                                {stat.change}
                            </span>
                        </div>
                        <h3 className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">{stat.name}</h3>
                        <p className="text-3xl font-black text-slate-800 tracking-tight">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Coming Soon Section */}
            <div className="relative overflow-hidden bg-slate-900 rounded-3xl p-12 text-center border border-slate-800 shadow-2xl">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent"></div>
                </div>

                <div className="relative z-10 max-w-xl mx-auto space-y-6">
                    <div className="inline-flex p-4 bg-indigo-500/10 rounded-full text-indigo-400 mb-4 border border-indigo-500/20">
                        <BarChart3 size={40} className="animate-pulse" />
                    </div>
                    <h3 className="text-3xl font-black text-white tracking-tight">Advanced Insights Coming Soon</h3>
                    <p className="text-slate-400 text-lg leading-relaxed font-medium">
                        We're building a powerful analytics engine that will give you deep insights into
                        which lenses and cameras your audience is most interested in.
                    </p>
                    <div className="pt-4">
                        <button className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-900/40 border border-indigo-400/30">
                            Notify Me on Launch
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
