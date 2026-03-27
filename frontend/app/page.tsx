'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Eye, 
  Map as MapIcon, 
  TrendingUp, 
  BookOpen, 
  Search, 
  ArrowRight, 
  Activity,
  ShieldCheck,
  Zap,
  Bot
} from 'lucide-react';
import { MapComponent } from './components/MapComponent';
import axios from 'axios';

const BACKEND_URL = 'http://localhost:5000';

export default function HomePage() {
    const [tenders, setTenders] = useState<any[]>([]);
    const [stats, setStats] = useState({
        totalTenders: 0,
        activeDistricts: 0,
        lastSyncTime: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [tendersRes, statsRes] = await Promise.all([
                    axios.get(`${BACKEND_URL}/api/tenders?limit=50`),
                    axios.get(`${BACKEND_URL}/api/tenders/stats`)
                ]);
                setTenders(tendersRes.data.data);
                setStats(statsRes.data.stats);
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <div className="min-h-screen bg-[#fafafa] dark:bg-[#020617] transition-colors duration-500">
            {/* Hero Section */}
            <section className="relative pt-20 pb-12 lg:pt-28 lg:pb-24 overflow-hidden border-b border-slate-200/60 transition-colors">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_45%_at_50%_50%,rgba(13,148,136,0.05)_0%,rgba(255,255,255,0)_100%)]"></div>
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div 
                            initial={{ x: -30, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.6 }}
                            className="space-y-8"
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-100 text-teal-700 text-xs font-bold uppercase tracking-wider">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                                </span>
                                Real-Time Transparency Feed
                            </div>
                            
                            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-slate-900 dark:text-white tracking-tight leading-[0.9]">
                                Third <span className="text-teal-600">Eye</span><br />
                                <span className="text-red-600 tracking-tighter">Budget.</span>
                            </h1>
                            
                            <p className="text-xl text-slate-500 dark:text-slate-400 font-medium max-w-lg leading-relaxed">
                                Bridging the gap between official data and ground reality across Nepal's 77 districts.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <Link href="/tenders" className="px-8 py-4 bg-slate-900 dark:bg-teal-600 text-white font-bold rounded-2xl hover:bg-teal-700 transition-all flex items-center gap-2 premium-shadow hover:-translate-y-1">
                                    <Search size={18} /> Explore Tenders
                                </Link>
                                <Link href="/budget" className="px-8 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold rounded-2xl hover:border-red-500 hover:text-red-600 transition-all hover:-translate-y-1">
                                    Analyze Budget
                                </Link>
                            </div>

                            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-100">
                                <div>
                                    <p className="text-3xl font-black text-slate-900 dark:text-white">{stats.totalTenders.toLocaleString()}</p>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Live Tenders</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-black text-slate-900 dark:text-white">{stats.activeDistricts}</p>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Districts</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-black text-slate-900 dark:text-white">Rs. 1.9T</p>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Budget Size</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div 
                            initial={{ x: 30, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="absolute -inset-4 bg-gradient-to-tr from-teal-500/10 to-red-500/10 blur-3xl -z-10 rounded-[3rem]"></div>
                            <MapComponent tenders={tenders} height="550px" zoom={7} showLegend={true} />
                            
                            {/* Floating Overlay Info */}
                            <div className="absolute top-6 right-6 z-20 glass p-4 rounded-2xl border border-white/40 shadow-2xl max-w-[180px]">
                                <p className="text-[10px] font-bold text-teal-700 uppercase mb-2">Active Hotspot</p>
                                <p className="text-sm font-bold text-slate-900">Kathmandu Valley has 42 new tenders today.</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Feature Bento Grid */}
            <section className="py-24 bg-white dark:bg-[#020617]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div 
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-6"
                    >
                        {/* 1. Bikas Ko Naksha (Large) */}
                        <motion.div variants={itemVariants} className="md:col-span-4 lg:col-span-4 bg-slate-50 dark:bg-slate-800/50 rounded-[2.5rem] p-8 lg:p-12 border border-slate-100 dark:border-slate-800 flex flex-col justify-between group hover:border-teal-500/30 transition-all">
                            <div>
                                <div className="p-4 bg-teal-100/50 dark:bg-teal-900/40 rounded-2xl w-fit mb-6 text-teal-700 dark:text-teal-400">
                                    <MapIcon size={24} />
                                </div>
                                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">Bikas Ko Naksha</h2>
                                <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium max-w-md">
                                    A geographical lens into Nepal's development. Track every major infrastructure project from Gandaki to Koshi in real-time.
                                </p>
                            </div>
                            <Link href="/projects" className="mt-8 flex items-center gap-2 text-teal-600 font-bold group-hover:translate-x-2 transition-transform">
                                Open Map View <ArrowRight size={18} />
                            </Link>
                        </motion.div>

                        {/* 2. AI Concierge (Small) */}
                        <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-2 bg-red-600 rounded-[2.5rem] p-8 text-white flex flex-col justify-between premium-shadow hover:scale-[1.02] transition-transform cursor-pointer">
                            <Bot size={32} className="mb-6 opacity-80" />
                            <div>
                                <h3 className="text-2xl font-black mb-2">Need Help?</h3>
                                <p className="text-red-100 text-sm font-medium mb-6">Ask me anything about the Budget (Arthatantra) or Procurement (Bolpatra).</p>
                                <div className="bg-white/20 rounded-xl p-3 text-xs border border-white/10 italic">
                                    "What are the EV tax benefits?"
                                </div>
                            </div>
                        </motion.div>

                        {/* 3. Budget Matrix (Medium) */}
                        <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-2 bg-[#020617] rounded-[2.5rem] p-8 text-white flex flex-col justify-between border border-slate-800">
                            <TrendingUp size={24} className="text-red-500 mb-6" />
                            <div>
                                <h3 className="text-2xl font-black mb-2 italic text-red-500">Arthatantra</h3>
                                <p className="text-slate-400 text-sm font-medium mb-6">Analyze where your tax money flows. Sankey diagrams and tax heatmaps for 2082/83.</p>
                                <Link href="/budget" className="inline-flex items-center gap-2 text-white font-bold hover:text-red-500 transition-colors">
                                    Visualize <ArrowRight size={16} />
                                </Link>
                            </div>
                        </motion.div>

                        {/* 4. Live Tender Feed (Large) */}
                        <motion.div variants={itemVariants} className="md:col-span-4 lg:col-span-4 bg-teal-800 rounded-[2.5rem] p-8 lg:p-12 text-white relative overflow-hidden group">
                           <div className="relative z-10 flex flex-col h-full justify-between">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-3xl font-black mb-4">Bolpatra Live</h3>
                                        <p className="text-teal-100 font-medium max-w-sm">Direct integration with Nepal's Public Procurement API. No delays, just data.</p>
                                    </div>
                                    <div className="flex gap-1">
                                        {[1,2,3].map(i => (
                                            <div key={i} className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}></div>
                                        ))}
                                    </div>
                                </div>
                                <div className="mt-8 grid grid-cols-2 gap-4">
                                    {tenders.slice(0, 4).map((t, i) => (
                                        <div key={i} className="bg-white/10 p-4 rounded-2xl border border-white/5 backdrop-blur-sm text-xs truncate">
                                            <p className="opacity-50 font-bold mb-1 uppercase tracking-tighter">{t.district || 'National'}</p>
                                            <p className="font-bold">{t.title}</p>
                                        </div>
                                    ))}
                                </div>
                           </div>
                           {/* Abstract visual */}
                           <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-10 group-hover:scale-110 transition-transform">
                                <Activity size={300} strokeWidth={0.5} />
                           </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Why it Matters */}
            <section className="py-24 border-t border-slate-100 dark:border-slate-800/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="space-y-4 mb-20"
                    >
                        <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">Closing the Accountability Loop</h2>
                        <p className="text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto">Third Eye is built on three core pillars designed to empower Nepalese citizens with actionable data.</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { title: 'Official APIs', desc: 'We source data directly from e-GP systems to ensure accuracy.', icon: <Zap className="text-teal-600"/> },
                            { title: 'Red Flag Alerts', desc: 'Our system automatically identifies suspicious patterns in procurement.', icon: <ShieldCheck className="text-red-600"/> },
                            { title: 'Community Ready', desc: 'Open data meant to be used by investigative journalists and citizens.', icon: <Eye className="text-slate-900"/> }
                        ].map((p, i) => (
                            <div key={i} className="space-y-4">
                                <div className="mx-auto w-16 h-16 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center justify-center border border-slate-100 dark:border-slate-700">
                                    {p.icon}
                                </div>
                                <h4 className="text-xl font-black text-slate-800 dark:text-slate-200">{p.title}</h4>
                                <p className="text-slate-500 dark:text-slate-400 font-medium text-sm leading-relaxed">{p.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}