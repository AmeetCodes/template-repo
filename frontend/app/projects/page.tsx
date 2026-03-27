'use client';

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { MapComponent } from '../components/MapComponent';
import { motion } from 'framer-motion';
import { Info, Map as MapIcon, Layers, Shield } from 'lucide-react';

const BACKEND_URL = 'http://localhost:5000';

export default function BikasMapPage() {
    const [tenders, setTenders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMapData = async () => {
            try {
                const res = await axios.get(`${BACKEND_URL}/api/tenders?limit=200`);
                setTenders(res.data.data);
            } catch (err) {
                console.error('Map fetch error:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchMapData();
    }, []);

    return (
        <div className="h-[calc(100vh-80px)] flex flex-col bg-[#fafafa]">
            {/* Header Area */}
            <div className="bg-white px-8 py-6 border-b border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 text-teal-600 font-black text-xs uppercase tracking-widest mb-1"
                    >
                        <MapIcon size={14} /> Geographical Transparency
                    </motion.div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                        Bikas Ko <span className="text-red-600 uppercase italic">Naksha</span>
                    </h1>
                </div>
                
                <div className="flex gap-4">
                    <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl flex items-center gap-3">
                        <div className="p-2 bg-teal-100 rounded-lg text-teal-600">
                            <Layers size={18} />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Layers</p>
                            <p className="text-sm font-bold text-slate-700">Bolpatra Live (v1)</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Map Container */}
            <div className="flex-1 relative overflow-hidden bg-slate-100 p-4 lg:p-8">
                <motion.div 
                    initial={{ scale: 0.98, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-full h-full bg-white rounded-[2rem] overflow-hidden shadow-2xl border border-slate-200 premium-shadow"
                >
                    <MapComponent 
                        tenders={tenders} 
                        height="100%" 
                        zoom={7.5} 
                        showLegend={true} 
                    />
                </motion.div>

                {loading && (
                    <div className="absolute inset-0 z-50 bg-slate-900/10 backdrop-blur-sm flex items-center justify-center">
                        <div className="glass p-8 rounded-3xl flex flex-col items-center gap-4">
                            <div className="w-10 h-10 border-4 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
                            <span className="font-black text-slate-800 tracking-tight">Syncing Live Map...</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Floating Info Note */}
            <div className="absolute bottom-12 right-12 z-20 max-w-xs transition-colors">
                <div className="glass p-6 rounded-[2rem] border-white/50 shadow-2xl space-y-4">
                    <div className="flex items-center gap-2 text-red-600">
                        <Shield size={18} />
                        <span className="text-xs font-black uppercase tracking-widest">System Alert</span>
                    </div>
                    <p className="text-sm font-medium text-slate-600 leading-relaxed">
                        Red hotspots indicate districts with higher-than-average tender activity. Click on markers for details.
                    </p>
                </div>
            </div>
        </div>
    );
}
