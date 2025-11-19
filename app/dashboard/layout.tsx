"use client";
import { Bell, Home, LineChart, User, Settings, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const Sidebar = () => {
    const pathname = usePathname();
    const navItems = [
        { href: '/dashboard', label: 'Dashboard', icon: Home },
        { href: '/dashboard/my-reports', label: 'My Reports', icon: LineChart },
        { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
        { href: '/dashboard/profile', label: 'Profile', icon: User },
    ];

    return (
        <aside className="w-64 bg-slate-50 border-r border-slate-200 flex flex-col">
            <div className="p-4 border-b border-slate-200">
                <h2 className="text-2xl font-bold text-slate-800">Dashboard</h2>
            </div>
            <nav className="flex-grow">
                <ul className="py-4">
                    {navItems.map(item => (
                        <li key={item.href} className="px-4 mb-2">
                            <Link href={item.href} className={`flex items-center p-3 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors ${pathname === item.href ? 'bg-green-100 text-green-800' : ''}`}>
                                <item.icon className="mr-3 h-5 w-5" />
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="p-4 border-t border-slate-200">
                <div className="flex items-center">
                    <Image src="/image.png" alt="User Avatar" width={40} height={40} className="rounded-full" />
                    <div className="ml-3">
                        <p className="text-sm font-medium text-slate-800">John Doe</p>
                        <p className="text-xs text-slate-500">john.doe@example.com</p>
                    </div>
                </div>
                <div className="mt-4 space-y-2">
                    <Link href="/dashboard/settings" className="flex items-center p-2 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors">
                        <Settings className="mr-3 h-5 w-5" />
                        <span className="text-sm font-medium">Settings</span>
                    </Link>
                    <Link href="/api/auth/logout" className="flex items-center p-2 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors">
                        <LogOut className="mr-3 h-5 w-5" />
                        <span className="text-sm font-medium">Logout</span>
                    </Link>
                </div>
            </div>
        </aside>
    )
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-white">
            <Sidebar />
            <main className="flex-1 p-6 sm:p-8 md:p-10 overflow-y-auto bg-slate-50/50">
                {children}
            </main>
        </div>
    );
}

