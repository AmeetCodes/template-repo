"use client";
import { Bell, Home, Shield, FileText, Briefcase, Users, Settings, LogOut, Eye } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const AdminSidebar = () => {
    const pathname = usePathname();
    const navItems = [
        { href: '/admin', label: 'Dashboard', icon: Home },
        { href: '/admin/reports', label: 'Reports', icon: Shield },
        { href: '/admin/moderation', label: 'Moderation', icon: Eye },
        { href: '/admin/contracts', label: 'Contracts', icon: Briefcase },
        { href: '/admin/projects', label: 'Projects', icon: FileText },
        { href: '/admin/users', label: 'Users', icon: Users },
    ];

    return (
        <aside className="w-64 bg-slate-800 text-slate-100 flex flex-col">
            <div className="p-4 border-b border-slate-700">
                <h2 className="text-2xl font-bold">Admin Panel</h2>
            </div>
            <nav className="flex-grow">
                <ul className="py-4">
                    {navItems.map(item => (
                        <li key={item.href} className="px-4 mb-2">
                            <Link href={item.href} className={`flex items-center p-3 hover:bg-slate-700 rounded-lg transition-colors ${pathname === item.href ? 'bg-slate-900' : ''}`}>
                                <item.icon className="mr-3 h-5 w-5" />
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="p-4 border-t border-slate-700">
                 <div className="flex items-center">
                    <Image src="/image.png" alt="Admin Avatar" width={40} height={40} className="rounded-full" />
                    <div className="ml-3">
                        <p className="text-sm font-medium">Admin User</p>
                        <p className="text-xs text-slate-400">admin@thirdeye.com</p>
                    </div>
                </div>
                <div className="mt-4 space-y-2">
                    <Link href="/admin/settings" className="flex items-center p-2 text-slate-300 hover:bg-slate-700 rounded-lg transition-colors">
                        <Settings className="mr-3 h-5 w-5" />
                        <span className="text-sm font-medium">Settings</span>
                    </Link>
                    <Link href="/" className="flex items-center p-2 text-slate-300 hover:bg-slate-700 rounded-lg transition-colors">
                        <LogOut className="mr-3 h-5 w-5" />
                        <span className="text-sm font-medium">Logout</span>
                    </Link>
                </div>
            </div>
        </aside>
    )
}

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-white">
            <AdminSidebar />
            <main className="flex-1 p-6 sm:p-8 md:p-10 overflow-y-auto bg-slate-50">
                {children}
            </main>
        </div>
    );
}
