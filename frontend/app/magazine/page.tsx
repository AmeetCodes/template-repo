"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { 
    BookOpen, 
    Download, 
    Share2, 
    ZoomIn, 
    ZoomOut, 
    ChevronLeft, 
    ChevronRight,
    ArrowLeft,
    FileText
} from 'lucide-react';
import Link from 'next/link';

export default function MagazinePage() {
  const pdfUrl = "/Public Procurement Magazine, 2082_eqf38rn.pdf";

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 font-sans selection:bg-teal-500/30 overflow-x-hidden">
      {/* Premium Header */}
      <header className="fixed top-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 z-50 px-8 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-500">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex items-center gap-4">
            <div className="bg-red-600 p-2.5 rounded-2xl text-white shadow-lg shadow-red-200">
              <BookOpen size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">
                सार्वजनिक खरिद पत्रिका <span className="text-slate-300 font-light mx-2">|</span> २०८२
              </h1>
              <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Public Procurement Magazine • Nepal Official</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center bg-slate-100 rounded-xl p-1 mr-4">
            <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg transition-all text-slate-500 hover:text-teal-600" title="Zoom In">
              <ZoomIn size={18} />
            </button>
            <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg transition-all text-slate-500 hover:text-teal-600" title="Zoom Out">
              <ZoomOut size={18} />
            </button>
          </div>
          
          <a 
            href={pdfUrl} 
            download
            className="flex items-center gap-2 bg-white border border-slate-200 hover:border-teal-500 hover:text-teal-600 px-5 py-2.5 rounded-2xl transition-all text-sm font-bold shadow-sm"
          >
            <Download size={18} /> <span className="hidden sm:inline">Download</span> PDF
          </a>
          <button className="bg-slate-900 hover:bg-teal-700 text-white px-5 py-2.5 rounded-2xl transition-all shadow-xl shadow-slate-200 text-sm font-bold flex items-center gap-2">
            <Share2 size={18} /> <span className="hidden sm:inline">Share</span>
          </button>
        </div>
      </header>

      {/* Main Magazine Viewer */}
      <main className="pt-32 pb-20 px-4 flex flex-col items-center min-h-screen">
        <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="relative w-full max-w-5xl aspect-[16/11] bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 premium-shadow group"
        >
          {/* Magazine Content Frame */}
          <iframe 
            src={`${pdfUrl}#toolbar=0&view=FitH`}
            className="w-full h-full border-none"
            title="Public Procurement Magazine"
          />

          {/* Navigation Overlay */}
          <div className="absolute inset-y-0 left-0 w-24 flex items-center justify-center bg-gradient-to-r from-white/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
             <button className="p-4 bg-white shadow-2xl rounded-full text-slate-900 hover:scale-110 transition-all border border-slate-100">
                <ChevronLeft size={32} />
             </button>
          </div>
          <div className="absolute inset-y-0 right-0 w-24 flex items-center justify-center bg-gradient-to-l from-white/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
             <button className="p-4 bg-white shadow-2xl rounded-full text-slate-900 hover:scale-110 transition-all border border-slate-100">
                <ChevronRight size={32} />
             </button>
          </div>
        </motion.div>

        {/* Info Cards Row */}
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6"
        >
            <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-red-50 text-red-600 rounded-2xl">
                    <FileText size={24} />
                </div>
                <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Document Specs</p>
                    <p className="text-sm font-bold text-slate-700 font-mono">184 Pages • 20 MB</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl">
                    <BookOpen size={24} />
                </div>
                <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Edition</p>
                    <p className="text-sm font-bold text-slate-700">Fiscal Year 2082/83</p>
                </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-[2rem] text-white flex items-center gap-4">
                <div className="p-3 bg-white/10 text-white rounded-2xl">
                    <Shield size={24} />
                </div>
                <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Verified</p>
                    <p className="text-sm font-bold">Official PPMO Source</p>
                </div>
            </div>
        </motion.div>
      </main>

      {/* Decorative Gradients */}
      <div className="fixed top-40 -left-64 w-[500px] h-[500px] bg-red-100/50 blur-[150px] rounded-full -z-10" />
      <div className="fixed bottom-0 -right-64 w-[500px] h-[500px] bg-teal-100/30 blur-[150px] rounded-full -z-10" />
    </div>
  );
}

const Shield = ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
);
