"use client";
import '@/app/globals.css';
import { EyeIcon, Menu, X } from 'lucide-react';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import { useState } from 'react';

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
    { href: '/projects', label: 'The Map (Bikas Ko Naksha)' },
    { href: '/tenders', label: 'Tenders (Bolpatra)' },
    { href: '/budget', label: 'Budget (Arthatantra)' },
    { href: '/satya-tathya', label: 'SatyaTathya (Civic Watchdog)' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo/Home */}
          <div className="shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-green-700 hover:text-green-600 transition duration-150 flex flex-row">
              ThirdEye <EyeIcon/>
            </Link>
          </div>

          {/* Primary Navigation Links */}
          <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-500 hover:text-green-700 border-b-2 border-transparent hover:border-green-500 transition duration-150"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Utility/Search/Lang */}
          <div className="flex items-center">
            <button className="p-2 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 mr-4">
              {/* Mock Search Icon */}
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
            <button className="text-sm font-medium text-gray-700 hover:text-green-700 hidden sm:block">
              EN / NP
            </button>
          </div>
          {/* Hamburger Menu */}
          <div className="sm:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="sm:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50"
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
        <footer className="bg-gray-800 text-white mt-12 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm">
                <p>&copy; {new Date().getFullYear()} Hamro Paisa. Connecting official data with ground reality.</p>
                <div className="mt-2 space-x-4">
                    <Link href="/about" className="hover:text-green-400">About Us</Link>
                    <Link href="/dashboard" className="hover:text-green-400">Dashboard</Link>
                    <Link href="/privacy" className="hover:text-green-400">Privacy Policy</Link>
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
    <html lang="en">
      <body className={inter.className + ' bg-gray-50 min-h-screen flex flex-col'}>
        <AuthProvider>
          <GlobalNavbar />
          <main className="grow">
            {children}
          </main>
          <GlobalFooter />
        </AuthProvider>
      </body>
    </html>
  );
}