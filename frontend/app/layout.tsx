"use client";
import '@/app/globals.css';
import { EyeIcon, Menu, X } from 'lucide-react';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import { useState } from 'react';

// Load the Inter font for a modern, clean look
import { ThirdEyeConcierge } from './components/ThirdEyeConcierge';

// Load the Inter font for a modern, clean look
const inter = Inter({ subsets: ['latin'] });

// Mock AuthProvider component (replace with your actual NextAuth setup)
const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  // In a real app, this would wrap your application with authentication context
  return <>{children}</>;
};

// Simple global Navbar component
const GlobalNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = [
    { href: '/tenders', label: 'Live Tenders (Bolpatra)' },
    { href: '/projects', label: 'The Map (Bikas Ko Naksha)' },
    { href: '/magazine', label: 'Procurement Magazine' },
    { href: '/budget', label: 'Budget (Arthatantra)' },
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo/Home */}
          <div className="shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-black text-slate-900 hover:text-teal-700 transition duration-150 flex items-center gap-2">
              <span className="bg-teal-600 text-white p-1 rounded-lg"><EyeIcon size={24}/></span>
              ThirdEye
            </Link>
          </div>

          {/* Primary Navigation Links */}
          <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center px-1 pt-1 text-sm font-bold text-slate-600 hover:text-teal-600 border-b-2 border-transparent hover:border-teal-500 transition duration-150"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Utility */}
          <div className="flex items-center space-x-4">
             <span className="text-xs font-bold text-slate-400 uppercase tracking-widest hidden md:block">Nepal Transparency Portal</span>
          </div>

          {/* Hamburger Menu */}
          <div className="sm:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-slate-500"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="sm:hidden bg-white border-b border-slate-100">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-3 py-2 rounded-md text-base font-bold text-slate-700 hover:text-teal-600 hover:bg-slate-50"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

// Simple global Footer component
const GlobalFooter = () => {
    return (
        <footer className="bg-slate-900 text-slate-400 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row justify-between items-center border-b border-slate-800 pb-8 mb-8">
                    <div className="text-2xl font-black text-white flex items-center gap-2 mb-4 sm:mb-0">
                        <EyeIcon className="text-teal-500"/> ThirdEye
                    </div>
                    <p className="text-sm font-medium">✨ Built for the Transparency Hackathon • Nepal {new Date().getFullYear()}</p>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-center text-xs gap-4">
                    <p>&copy; {new Date().getFullYear()} ThirdEye Platform. Connecting official data with ground reality.</p>
                    <div className="space-x-6">
                        <Link href="/" className="hover:text-white transition">Home</Link>
                        <Link href="/tenders" className="hover:text-white transition">Live Tenders</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className + ' bg-gray-50 min-h-screen flex flex-col'}>
        <AuthProvider>
          <GlobalNavbar />
          <main className="grow">
            {children}
          </main>
          <GlobalFooter />
          <ThirdEyeConcierge />
        </AuthProvider>
      </body>
    </html>
  );
}