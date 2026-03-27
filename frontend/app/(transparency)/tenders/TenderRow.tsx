'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

// --- Sub-Component: MoneyFormatter ---
const MoneyFormatter: React.FC<{ amount: number }> = ({ amount }) => {
    const formatted = new Intl.NumberFormat('en-NP', {
        style: 'currency',
        currency: 'NPR',
        maximumFractionDigits: 0,
    }).format(amount);

    return (
        <span className="text-xl font-black text-green-700 tracking-tight">
            {formatted}
        </span>
    );
};

// --- Sub-Component: RedFlagIndicator ---
const RedFlagIndicator: React.FC<{ flags: string[] }> = ({ flags }) => {
    if (flags.length === 0) return null;
    return (
        <div className="flex flex-wrap gap-1.5">
            {flags.map((flag, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[9px] font-black uppercase border border-red-100 animate-pulse">
                    🚩 {flag}
                </span>
            ))}
        </div>
    );
};

interface TenderRowProps {
    tender: any;
}

const TenderRow: React.FC<TenderRowProps> = ({ tender }) => {
    const deadline = tender.submission_date ? new Date(tender.submission_date) : null;
    const isShortDeadline = tender.remaining_days !== null && tender.remaining_days <= 5;
    
    const flags: string[] = [];
    if (isShortDeadline) flags.push('Short Deadline');
    if (tender.private) flags.push('Single Source');

    const amount = (tender.award_result && tender.award_result.length > 0) 
                   ? tender.award_result[0].price 
                   : (tender.estimated_cost?.length > 0 ? tender.estimated_cost[0].amount : (tender.rawPayload?.estimated_amount || 0));

    const lastSynced = tender.lastSynced ? new Date(tender.lastSynced) : null;
    const isHighRisk = (tender.transparencyScore || 100) < 60;

    return (
        <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className={`group relative block p-5 rounded-[2rem] transition duration-500 border shadow-sm hover:shadow-2xl hover:-translate-y-1 bg-white border-gray-100 overflow-hidden ${isHighRisk ? 'ring-2 ring-red-100 bg-red-50/10' : ''}`}
        >
            {/* Visual Progress Bar for Remaining Days */}
            <div className={`absolute top-0 left-0 h-1.5 transition-all group-hover:h-2 rounded-t-3xl ${isShortDeadline ? 'bg-red-500 w-full' : 'bg-teal-500 w-1/3'}`}></div>
            
            {isHighRisk && (
                <div className="absolute top-4 right-4 z-10 rotate-12">
                    <span className="bg-red-600 text-white text-[8px] font-black px-3 py-1 rounded-full shadow-lg shadow-red-200 border border-red-400">🔥 DEEP SCAN SUGGESTED</span>
                </div>
            )}

            <div className="flex flex-col md:flex-row gap-6 items-center">
                {/* Image Section */}
                <div 
                    className="shrink-0 w-full md:w-32 h-40 md:h-32 bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 relative group-hover:shadow-inner transition cursor-zoom-in"
                    onClick={(e) => {
                        e.stopPropagation();
                        tender.image && window.open(tender.image, '_blank');
                    }}
                    title="Click to view full image"
                >
                    {tender.image ? (
                        <img 
                            src={tender.image} 
                            alt={tender.title} 
                            className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                            onError={(e) => (e.currentTarget.src = 'https://placehold.co/400x400/f3f4f6/374151?text=No+Image')}
                        />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
                             <svg className="w-8 h-8 opacity-20" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd"></path></svg>
                        </div>
                    )}
                </div>

                {/* Content Section */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                        <span className="text-[10px] uppercase font-black tracking-widest text-teal-600 bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-100">{tender.notice_category || 'Tender'}</span>
                        <span className="h-1 w-1 bg-gray-200 rounded-full"></span>
                        <Link href={`/tenders?district=${encodeURIComponent(tender.district)}`} className="text-[10px] font-bold text-gray-400 uppercase tracking-wide hover:text-teal-600 transition">{tender.district || 'National'}</Link>
                    </div>
                    <h3 className="text-xl font-black text-gray-900 group-hover:text-teal-700 transition line-clamp-2 leading-tight tracking-tight">
                        {tender.title}
                    </h3>
                    <div className="flex items-center gap-4 mt-3">
                        <p className="text-[10px] text-gray-400 font-bold flex items-center opacity-70">
                        <svg className="w-3.5 h-3.5 mr-1.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd"></path></svg>
                        {tender.public_entity_name || 'Department of Infrastructure'}
                        </p>
                        {lastSynced && (
                            <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">• Updated {lastSynced.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        )}
                    </div>
                </div>

                {/* Details Section */}
                <div className="flex shrink-0 gap-6 items-center pr-4">
                    {/* Transparency Score Gauge */}
                    <div className="flex flex-col items-center">
                        <div className={`relative flex items-center justify-center w-14 h-14 rounded-full border-4 ${
                            tender.transparencyScore >= 90 ? 'border-teal-500 text-teal-700 bg-teal-50/30' : 
                            tender.transparencyScore >= 60 ? 'border-amber-400 text-amber-700 bg-amber-50/30' : 
                            'border-red-500 text-red-700 bg-red-50/30'
                        } font-black text-sm shadow-sm transition-all group-hover:scale-110`}>
                            {tender.transparencyScore}%
                        </div>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter mt-2">Civic Score</span>
                    </div>

                    <div className="hidden lg:block min-w-[140px]">
                        <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1.5">Market Value (EST.)</p>
                        {amount > 0 ? (
                            <MoneyFormatter amount={amount} />
                        ) : (
                            <span className="text-sm font-black text-gray-400 uppercase tracking-tighter italic">NPR Quote Only</span>
                        )}
                    </div>

                    <div className="hidden sm:block min-w-[100px]">
                        <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1.5">Deadline</p>
                        <p className={`font-black text-sm ${isShortDeadline ? 'text-red-600' : 'text-slate-800'}`}>
                            {deadline ? deadline.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) : 'N/A'}
                        </p>
                        <div className="mt-1.5">
                            <RedFlagIndicator flags={flags} />
                        </div>
                    </div>

                    <div className="flex flex-col items-center min-w-[90px] space-y-3">
                        {tender.transparencyScore < 60 ? (
                            <button 
                                className="w-full flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl bg-red-600 text-white text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition shadow-xl shadow-red-100 animate-pulse active:scale-95 group/btn"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const tweetText = encodeURIComponent(`🚨 RED ALERT: Found a suspicious tender "${tender.title}" with a ${tender.transparencyScore}% transparency score. Needs urgent scrutiny! #ThirdEye #Nepal`);
                                    window.open(`https://twitter.com/intent/tweet?text=${tweetText}`, '_blank');
                                }}
                            >
                                <span className="group-hover/btn:animate-bounce text-xs">🚨</span> ALERT
                            </button>
                        ) : tender.transparencyScore < 90 ? (
                            <button 
                                className="w-full flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl bg-amber-500 text-white text-[10px] font-black uppercase tracking-widest hover:bg-amber-600 transition shadow-xl shadow-amber-100 active:scale-95 group/btn"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const tweetText = encodeURIComponent(`⚠️ WATCHDOG: Monitoring "${tender.title}" (${tender.transparencyScore}% score). Keeping an eye on development! #ThirdEye #Accountability`);
                                    window.open(`https://twitter.com/intent/tweet?text=${tweetText}`, '_blank');
                                }}
                            >
                                <span className="text-xs">⚠️</span> WATCH
                            </button>
                        ) : (
                            <button 
                                className="w-full flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl bg-teal-600 text-white text-[10px] font-black uppercase tracking-widest hover:bg-teal-700 transition shadow-xl shadow-teal-100 active:scale-95 group/btn"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const tweetText = encodeURIComponent(`✨ PRO-VIEW: This tender for "${tender.title}" has an elite ${tender.transparencyScore}% transparency score! Great to see open procurement. #ThirdEye #GoodGovernance`);
                                    window.open(`https://twitter.com/intent/tweet?text=${tweetText}`, '_blank');
                                }}
                            >
                                <span className="text-xs">✨</span> SHARE
                            </button>
                        )}
                        <button className="w-full px-3 py-2.5 rounded-2xl bg-gray-900 text-white text-[10px] font-black uppercase tracking-widest hover:bg-teal-700 transition active:scale-95 shadow-lg shadow-gray-200">
                            INSPECT
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default TenderRow;
