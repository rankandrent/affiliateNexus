"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import {
    LayoutDashboard,
    FileText,
    Image as ImageIcon,
    BarChart3,
    Settings,
    LogOut,
    ShieldCheck
} from "lucide-react";

export default function AdminLayout({ children }: { children: ReactNode }) {
    const navItems = [
        { name: "Overview", href: "/admin", icon: LayoutDashboard },
        { name: "Content Desk", href: "/admin/posts", icon: FileText },
        { name: "Media Manager", href: "/admin/media", icon: ImageIcon },
        { name: "EEAT Governance", href: "/admin/eeat", icon: ShieldCheck },
        { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
        { name: "Settings", href: "/admin/settings", icon: Settings },
    ];

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white flex flex-col fixed inset-y-0 shadow-xl">
                <div className="p-6 border-b border-slate-800">
                    <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                        <span className="p-1.5 bg-indigo-500 rounded-lg">
                            <ImageIcon size={18} />
                        </span>
                        Admin <span className="text-indigo-400">Panel</span>
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">allbestoflens.com</p>
                </div>

                <nav className="flex-1 p-4 space-y-2 py-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all duration-200 group"
                        >
                            <item.icon size={20} className="text-slate-400 group-hover:text-indigo-400 transition-colors" />
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <button
                        onClick={() => signOut({ callbackUrl: "/admin/login" })}
                        className="flex items-center gap-3 px-4 py-2.5 w-full text-slate-300 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-all duration-200"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="ml-64 flex-1 p-8">
                <header className="mb-8 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-slate-800">Dashboard</h2>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-slate-500">Welcome, <strong>Sharon Advik</strong></span>
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                            SA
                        </div>
                    </div>
                </header>

                <div className="bg-white rounded-xl shadow-sm min-h-[calc(100vh-10rem)] p-6 border border-slate-200">
                    {children}
                </div>
            </main>
        </div>
    );
}
