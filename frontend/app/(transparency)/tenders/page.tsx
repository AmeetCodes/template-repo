import React from 'react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

async function fetchBolpatraTenders(page = 1, search = '', district = '', category = '', minScore = '', maxScore = '') {
  const url = new URL('http://localhost:5000/api/tenders');
  url.searchParams.append('page', page.toString());
  url.searchParams.append('limit', '20');
  if (search) url.searchParams.append('search', search as string);
  if (district) url.searchParams.append('district', district as string);
  if (category) url.searchParams.append('category', category as string);
  if (minScore) url.searchParams.append('minScore', minScore as string);
  if (maxScore) url.searchParams.append('maxScore', maxScore as string);

  try {
    const res = await fetch(url.toString(), { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch from Backend API');
    return res.json();
  } catch (error) {
    console.error('Frontend Fetch Error:', error);
    return null;
  }
}

async function fetchTenderStats() {
  const url = `http://localhost:5000/api/tenders/stats`;
  try {
    const res = await fetch(url, { cache: 'no-store' });
    return res.json();
  } catch (error) {
    return null;
  }
}

import TenderRow from './TenderRow';

// --- Sub-Component: MarketInsight ---
const MarketInsight: React.FC<{ stats: any }> = ({ stats }) => {
    if (!stats) return null;
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-slate-900 rounded-3xl p-6 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/20 rounded-full blur-3xl"></div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-teal-400 mb-4">Top Procurement Hotspots</h4>
                <div className="flex flex-wrap gap-3">
                    {stats.topDistricts?.slice(0, 3).map((d: any, idx: number) => (
                        <Link key={idx} href={`/tenders?district=${encodeURIComponent(d.name)}`} className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 hover:bg-white/20 transition">
                            <span className="text-sm font-bold">{d.name}</span>
                            <span className="ml-2 text-[10px] font-black text-teal-300 bg-teal-300/10 px-1.5 py-0.5 rounded">{d.count}</span>
                        </Link>
                    ))}
                </div>
            </div>
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl"></div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Most Active Public Entities</h4>
                <div className="flex flex-wrap gap-3">
                    {stats.topEntities?.slice(0, 3).map((e: any, idx: number) => (
                        <div key={idx} className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 max-w-[200px] truncate">
                            <span className="text-sm font-bold text-slate-700 truncate">{e.name}</span>
                            <span className="ml-2 text-[10px] font-black text-blue-600 bg-blue-100 px-1.5 py-0.5 rounded">{e.count}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// --- Sub-Component: Filter Sidebar ---
const TenderFilters: React.FC<{ total: number; currentSearch: string; currentDistrict: string }> = ({ total, currentSearch, currentDistrict }) => {
    return (
        <aside className="lg:w-80">
            <form action="/tenders" method="GET" className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sticky top-24">
                <h2 className="text-2xl font-black text-gray-900 mb-8 tracking-tighter">Live Filters</h2>
                
                <div className="space-y-8">
                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3 block">Search Notice</label>
                        <div className="relative">
                            <input 
                                name="search" 
                                type="text" 
                                defaultValue={currentSearch}
                                className="w-full bg-gray-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-teal-500" 
                                placeholder="e.g. Bridge, Medical..." 
                            />
                            <div className="absolute right-4 top-4 text-gray-300">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3 block">District</label>
                        <input 
                            name="district" 
                            type="text" 
                            defaultValue={currentDistrict}
                            className="w-full bg-gray-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-teal-500" 
                            placeholder="e.g. Kathmandu" 
                        />
                    </div>

                    <div>
                         <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4 block">Risk Watchlist</label>
                         <div className="flex items-center p-4 bg-red-50 rounded-2xl border border-red-100">
                            <input 
                                name="isRiskOnly" 
                                type="checkbox" 
                                defaultChecked={currentSearch === 'risk'} // Simple logic: if search includes risk or a dedicated param
                                // Alternatively, use a real param
                                value="true"
                                className="w-5 h-5 rounded-lg border-red-200 text-red-600 focus:ring-red-500" 
                            />
                            <span className="ml-3 text-xs font-bold text-red-800">Show Suspicious Notices</span>
                         </div>
                    </div>
                </div>

                <button type="submit" className="w-full mt-10 py-4 bg-teal-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-teal-200 hover:bg-teal-700 transition">
                   Apply (Found {total})
                </button>
                
                { (currentSearch || currentDistrict) && (
                    <Link href="/tenders" className="block text-center mt-4 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600">
                        Clear all filters
                    </Link>
                )}
            </form>
        </aside>
    );
};

// --- Main Page Component ---
export default async function TendersPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedParams = await searchParams;
  const pageStr = typeof resolvedParams.page === 'string' ? resolvedParams.page : '1';
  const page = parseInt(pageStr, 10) || 1;
  
  const search = typeof resolvedParams.search === 'string' ? resolvedParams.search : '';
  const district = typeof resolvedParams.district === 'string' ? resolvedParams.district : '';
  const category = typeof resolvedParams.category === 'string' ? resolvedParams.category : '';
  const isRiskOnly = typeof resolvedParams.isRiskOnly === 'string'; // param is present
  const maxScore = isRiskOnly ? '40' : ''; 
  
  const [data, statsData] = await Promise.all([
      fetchBolpatraTenders(page, search, district, category, '', maxScore),
      fetchTenderStats()
  ]);

  const results = data?.data || [];
  const total = data?.total || 0;
  const stats = statsData?.stats || null;

    return (
        <div className="max-w-7xl mx-auto py-12 px-6">
            <header className="mb-16">
                <div className="flex items-center space-x-3 mb-4">
                    <span className="inline-block w-12 h-1 bg-teal-600 rounded-full"></span>
                    <span className="text-xs font-black uppercase tracking-widest text-teal-600">Official Procurement Stream</span>
                </div>
                <h1 className="text-6xl font-black text-gray-900 tracking-tighter mb-4">
                   Tender Feed <span className="text-gray-300">/</span> <span className="text-teal-600">Bolpatra</span>
                </h1>
                <p className="text-xl text-gray-500 font-medium max-w-2xl">
                    Real-time infrastructure and service bids from across Nepal, enhanced with civic intelligence.
                </p>
            </header>

            <MarketInsight stats={stats} />

            <div className="flex flex-col lg:flex-row gap-12">
                <TenderFilters total={total} currentSearch={search} currentDistrict={district} />

                <div className="flex-1">
                    <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-6">
                         <h2 className="text-2xl font-black text-gray-900 tracking-tight">Active Notices</h2>
                         <div className="flex items-center space-x-2">
                             <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                             <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Live Updating</span>
                         </div>
                    </div>

                    <div className="space-y-6">
                        {results.map((tender: any) => (
                            <TenderRow key={tender.id || tender._id} tender={tender} />
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-16 flex items-center justify-between bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                        <Link 
                            href={`/tenders?page=${Math.max(1, page - 1)}`} 
                            className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition ${page <= 1 ? 'opacity-30 pointer-events-none' : 'hover:bg-gray-50'}`}
                        >
                            Previous
                        </Link>
                        <div className="text-xs font-black text-gray-400">Page <span className="text-gray-900">{page}</span></div>
                        <Link 
                            href={`/tenders?page=${page + 1}`} 
                            className="px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest bg-gray-900 text-white hover:bg-teal-600 transition"
                        >
                            Next Page
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}