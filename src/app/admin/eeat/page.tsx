"use client";

import { useState, useEffect } from "react";
import {
    UserPlus,
    Edit,
    Trash2,
    ShieldCheck,
    Link as LinkIcon,
    Twitter,
    Linkedin,
    Globe,
    PlusCircle,
    X,
    Camera
} from "lucide-react";
import { getAuthors, saveAuthor, deleteAuthor } from "../actions";

export default function EEATGovernancePage() {
    const [authors, setAuthors] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingAuthor, setEditingAuthor] = useState<any>(null);
    const [formData, setFormData] = useState<any>({
        name: "",
        slug: "",
        image: "",
        bio: "",
        jobTitle: "",
        description: "",
        knowsAbout: [""],
        socials: { twitter: "", linkedin: "", website: "" }
    });

    useEffect(() => {
        fetchAuthors();
    }, []);

    async function fetchAuthors() {
        setIsLoading(true);
        const data = await getAuthors();
        setAuthors(data);
        setIsLoading(false);
    }

    const openEdit = (author: any) => {
        setEditingAuthor(author);
        setFormData({
            name: author.name || "",
            slug: author.slug || "",
            image: author.image || "",
            bio: author.bio || "",
            jobTitle: author.jobTitle || "",
            description: author.description || "",
            knowsAbout: author.knowsAbout?.length > 0 ? author.knowsAbout : [""],
            socials: author.socials || { twitter: "", linkedin: "", website: "" }
        });
        setIsFormOpen(true);
    };

    const openCreate = () => {
        setEditingAuthor(null);
        setFormData({
            name: "",
            slug: "",
            image: "",
            bio: "",
            jobTitle: "",
            description: "",
            knowsAbout: [""],
            socials: { twitter: "", linkedin: "", website: "" }
        });
        setIsFormOpen(true);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        const result = await saveAuthor(formData, editingAuthor?._id);
        if (result.success) {
            setIsFormOpen(false);
            fetchAuthors();
        } else {
            alert("Error: " + result.error);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm("Are you sure you want to delete this author?")) {
            await deleteAuthor(id);
            fetchAuthors();
        }
    };

    const addKnowsAbout = () => {
        setFormData({ ...formData, knowsAbout: [...formData.knowsAbout, ""] });
    };

    const updateKnowsAbout = (index: number, value: string) => {
        const updated = [...formData.knowsAbout];
        updated[index] = value;
        setFormData({ ...formData, knowsAbout: updated });
    };

    const removeKnowsAbout = (index: number) => {
        const updated = formData.knowsAbout.filter((_: any, i: number) => i !== index);
        setFormData({ ...formData, knowsAbout: updated });
    };

    return (
        <div className="space-y-8 pb-20">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">EEAT Governance</h2>
                    <p className="text-sm text-slate-500">Manage author trust signals and expertise markers</p>
                </div>
                <button
                    onClick={openCreate}
                    className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
                >
                    <UserPlus size={18} />
                    Add Author Profile
                </button>
            </div>

            {/* Authors List */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm transition-all">
                {isLoading ? (
                    <div className="p-20 text-center text-slate-400">Loading authors...</div>
                ) : authors.length === 0 ? (
                    <div className="p-20 text-center">
                        <div className="flex justify-center mb-4">
                            <ShieldCheck size={48} className="text-slate-200" />
                        </div>
                        <p className="text-slate-500 font-medium italic">No author profiles found. Create one to improve EEAT.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 italic">Author</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 italic">Expertise</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 italic">Social Signals</th>
                                    <th className="px-6 py-4 text-right"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {authors.map((author) => (
                                    <tr key={author._id} className="group hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-100 border border-slate-200">
                                                    {author.image ? (
                                                        <img src={author.image} alt={author.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-slate-300">
                                                            <UserPlus size={20} />
                                                        </div>
                                                    )}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-slate-800">{author.name}</div>
                                                    <div className="text-[10px] font-bold text-indigo-500 uppercase tracking-tighter">{author.jobTitle}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-wrap gap-1">
                                                {author.knowsAbout?.slice(0, 3).map((topic: string) => (
                                                    <span key={topic} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold">
                                                        {topic}
                                                    </span>
                                                ))}
                                                {author.knowsAbout?.length > 3 && <span className="text-[10px] text-slate-400 font-bold">+{author.knowsAbout.length - 3}</span>}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2 text-slate-400">
                                                {author.socials?.twitter && <Twitter size={14} className="hover:text-sky-500 transition-colors" />}
                                                {author.socials?.linkedin && <Linkedin size={14} className="hover:text-blue-600 transition-colors" />}
                                                {author.socials?.website && <Globe size={14} className="hover:text-emerald-500 transition-colors" />}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={() => openEdit(author)} className="p-2 text-slate-400 hover:text-indigo-600"><Edit size={18} /></button>
                                                <button onClick={() => handleDelete(author._id)} className="p-2 text-slate-400 hover:text-red-500"><Trash2 size={18} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Author Form Modal */}
            {isFormOpen && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 flex flex-col max-h-[90vh]">
                        <div className="p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
                            <h3 className="text-xl font-black text-slate-800 tracking-tight">
                                {editingAuthor ? "Update Author Profile" : "New Expert Profile"}
                            </h3>
                            <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X size={20} /></button>
                        </div>

                        <form onSubmit={handleSave} className="p-8 overflow-y-auto space-y-8">
                            {/* Profile Header Fields */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest italic">Full Name</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white transition-all font-bold"
                                        placeholder="e.g. Sharon Advik"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest italic">Expert Image URL</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={formData.image}
                                            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white transition-all font-bold"
                                            placeholder="URL to headshot..."
                                        />
                                        <Camera className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest italic">Job Title / Credentials</label>
                                    <input
                                        type="text"
                                        value={formData.jobTitle}
                                        onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white transition-all font-bold"
                                        placeholder="e.g. Professional Photographer"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest italic">Personal Bio (Short)</label>
                                    <input
                                        type="text"
                                        value={formData.bio}
                                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white transition-all font-bold"
                                        placeholder="Author box tagline..."
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest italic">Full Expertise Profile (Description)</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white transition-all font-medium h-32"
                                    placeholder="Detailed professional summary for EEAT signals..."
                                />
                            </div>

                            {/* Expertise Areas */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest italic">Expertise Areas (Knows About)</label>
                                    <button type="button" onClick={addKnowsAbout} className="text-[10px] font-black text-indigo-500 flex items-center gap-1 hover:text-slate-900 transition-colors uppercase italic">
                                        <PlusCircle size={14} /> Add Topic
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {formData.knowsAbout.map((topic: string, idx: number) => (
                                        <div key={idx} className="relative group/tag">
                                            <input
                                                type="text"
                                                value={topic}
                                                onChange={(e) => updateKnowsAbout(idx, e.target.value)}
                                                className="pl-3 pr-8 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 min-w-[120px] focus:outline-none focus:border-indigo-500 transition-colors"
                                                placeholder="e.g. Mirrorless Cameras"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeKnowsAbout(idx)}
                                                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300 hover:text-red-500 transition-colors"
                                            >
                                                <X size={12} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Social Proof */}
                            <div className="space-y-4">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest italic">Social Proof & Authority Signals</label>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="relative">
                                        <Twitter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                        <input
                                            type="text"
                                            placeholder="Twitter URL"
                                            value={formData.socials.twitter}
                                            onChange={(e) => setFormData({ ...formData, socials: { ...formData.socials, twitter: e.target.value } })}
                                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-100 rounded-xl text-xs font-bold focus:outline-none focus:border-indigo-500"
                                        />
                                    </div>
                                    <div className="relative">
                                        <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                        <input
                                            type="text"
                                            placeholder="LinkedIn URL"
                                            value={formData.socials.linkedin}
                                            onChange={(e) => setFormData({ ...formData, socials: { ...formData.socials, linkedin: e.target.value } })}
                                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-100 rounded-xl text-xs font-bold focus:outline-none focus:border-indigo-500"
                                        />
                                    </div>
                                    <div className="relative">
                                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                        <input
                                            type="text"
                                            placeholder="Personal Website"
                                            value={formData.socials.website}
                                            onChange={(e) => setFormData({ ...formData, socials: { ...formData.socials, website: e.target.value } })}
                                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-100 rounded-xl text-xs font-bold focus:outline-none focus:border-indigo-500"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Sticky Footer for Side-Effects */}
                            <div className="sticky bottom-0 bg-white pt-6 pb-2 mt-auto border-t border-slate-50 flex gap-4">
                                <button
                                    type="submit"
                                    className="flex-1 py-3 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-slate-200 hover:bg-black transition-all"
                                >
                                    {editingAuthor ? "Sync Author Data" : "Deploy Profile"}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsFormOpen(false)}
                                    className="px-8 py-3 bg-slate-100 text-slate-500 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-200 transition-all italic"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
