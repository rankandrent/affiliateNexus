import { Settings as SettingsIcon, Globe, ShieldCheck, CreditCard, Bell, ExternalLink } from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="max-w-4xl space-y-8 pb-12">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Site Settings</h2>
                    <p className="text-sm text-slate-500">Global configurations for your review platform</p>
                </div>
                <button className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-xl hover:bg-slate-900 transition-all shadow-lg shadow-indigo-100">
                    Save Changes
                </button>
            </div>

            {/* General Settings */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-50 overflow-hidden">
                <div className="p-6 bg-slate-50/50">
                    <div className="flex items-center gap-3 text-slate-800 mb-1">
                        <Globe size={20} className="text-indigo-500" />
                        <h3 className="font-black text-sm uppercase tracking-wider">General Configuration</h3>
                    </div>
                </div>

                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-600 italic">Site Name</label>
                        <input
                            type="text"
                            defaultValue="AllBestOfLens"
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 transition-colors font-medium"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-600 italic">Site Business Email</label>
                        <input
                            type="email"
                            defaultValue="admin@allbestoflens.com"
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 transition-colors font-medium"
                        />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                        <label className="text-sm font-bold text-slate-600 italic">SEO Meta Title Pattern</label>
                        <input
                            type="text"
                            defaultValue="{title} | AllBestOfLens"
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 transition-colors font-medium"
                        />
                    </div>
                </div>
            </section>

            {/* Affiliate & Tracking */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-50 overflow-hidden">
                <div className="p-6 bg-slate-50/50">
                    <div className="flex items-center gap-3 text-slate-800 mb-1">
                        <CreditCard size={20} className="text-emerald-500" />
                        <h3 className="font-black text-sm uppercase tracking-wider">Affiliate & Tracking</h3>
                    </div>
                </div>

                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-600 italic">Amazon Associate ID</label>
                            <input
                                type="text"
                                placeholder="e.g. allbest-20"
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 transition-colors font-medium"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-600 italic">Google Analytics ID</label>
                            <input
                                type="text"
                                placeholder="G-XXXXXXXXXX"
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 transition-colors font-medium"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Security */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-50 overflow-hidden opacity-75">
                <div className="p-6 bg-slate-50/50 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-slate-800">
                        <ShieldCheck size={20} className="text-amber-500" />
                        <h3 className="font-black text-sm uppercase tracking-wider">Security & Access</h3>
                    </div>
                    <span className="text-[10px] font-black bg-amber-100 text-amber-700 px-2 py-0.5 rounded uppercase tracking-tighter">Admin Only</span>
                </div>

                <div className="p-6">
                    <p className="text-sm text-slate-400 italic">Advanced security settings and API key rotations are coming in the next update.</p>
                </div>
            </section>
        </div>
    );
}
