'use client';

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { SankeyChart } from '../components/SankeyChart';
import { TaxHeatmap } from '../components/TaxHeatmap';
import { Landmark, TrendingUp, Wallet, ArrowRight, Loader2, BarChart3, PieChart } from 'lucide-react';
import Link from 'next/link';

const BACKEND_URL = 'http://localhost:5000';

export default function BudgetPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${BACKEND_URL}/api/budget/data`);
        setData(res.data);
      } catch (err) {
        console.error('Error fetching budget data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-12 h-12 animate-spin text-teal-600" />
            <p className="font-black text-slate-400 uppercase tracking-widest text-[10px]">Processing Arthatantra Data...</p>
        </div>
      </div>
    );
  }

  // Process data for Sankey
  const prepareSankeyData = () => {
    if (!data) return { nodes: [], links: [] };

    const nodes = [
      { name: 'Revenue' },
      { name: 'Foreign Grants' },
      { name: 'Loans & Borrowing' },
      { name: 'Recurring Expenditures' },
      { name: 'Capital Expenditures' },
      { name: 'Debt Financing' },
    ];

    const topMinistries = [...data.ministry_allocations]
      .sort((a, b) => b.total - a.total)
      .slice(0, 8);
    
    topMinistries.forEach(m => nodes.push({ name: m.ministry }));

    const links = [
      { source: 'Revenue', target: 'Recurring Expenditures', value: 1180.98 },
      { source: 'Revenue', target: 'Capital Expenditures', value: 134.02 },
      { source: 'Foreign Grants', target: 'Capital Expenditures', value: 53.45 },
      { source: 'Loans & Borrowing', target: 'Capital Expenditures', value: 220.42 },
      { source: 'Loans & Borrowing', target: 'Debt Financing', value: 375.24 },
    ];

    topMinistries.forEach(m => {
      if (m.ministry.includes('Education') || m.ministry.includes('Health') || m.ministry.includes('Home')) {
        links.push({ source: 'Recurring Expenditures', target: m.ministry, value: m.total / 100000 });
      } else {
        links.push({ source: 'Capital Expenditures', target: m.ministry, value: m.total / 100000 });
      }
    });

    return { nodes, links };
  };

  const sankeyData = prepareSankeyData();

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 selection:bg-teal-500/20">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20 space-y-16">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 pb-12 border-b border-slate-200/60">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-red-600 text-[10px] font-black uppercase tracking-widest">
                Fiscal Policy Analysis
            </div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl lg:text-6xl font-black tracking-tight text-slate-900"
            >
              Artha<span className="text-teal-600">tantra</span> <span className="text-slate-300 font-light mx-2">/</span> <span className="text-red-600 italic">2082.83</span>
            </motion.h1>
            <p className="text-slate-500 text-lg font-medium max-w-2xl leading-relaxed">
                Tracing the flow of Nepal's federal budget from source to application. Empowering citizens through transparency.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full lg:w-auto">
            <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between h-32 premium-shadow min-w-[180px]">
              <div className="p-2 bg-teal-50 text-teal-600 rounded-xl w-fit">
                <TrendingUp size={18} />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Growth Target</p>
                <p className="text-xl font-black text-slate-900">{data.summary.economic_growth_target}</p>
              </div>
            </div>
            <div className="bg-slate-900 p-6 rounded-[2rem] text-white flex flex-col justify-between h-32 shadow-2xl min-w-[180px]">
              <div className="p-2 bg-white/10 text-white rounded-xl w-fit">
                <Wallet size={18} />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total Outlay</p>
                <p className="text-xl font-black">Rs. 1,964.11 B</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Visualization Grid */}
        <div className="grid grid-cols-1 gap-20">
          {/* Sankey Section */}
          <section className="space-y-12">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-teal-600 flex items-center justify-center text-white shadow-lg shadow-teal-100">
                    <BarChart3 size={24} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">Financial Flow Map</h2>
                    <p className="text-slate-400 font-medium text-sm italic">Where Your Tax Rupee Goes (Source → Type → Allocation)</p>
                  </div>
                </div>
            </div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass p-8 lg:p-12 rounded-[3.5rem] border-white/50 premium-shadow relative overflow-x-auto"
            >
              <div className="min-w-[1000px]">
                <SankeyChart data={sankeyData} width={1100} height={550} />
              </div>
            </motion.div>

            <div className="flex gap-12 justify-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
              <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-teal-500"></div> Revenue Sources</span>
              <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500"></div> Expenditure Types</span>
              <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-slate-900"></div> Ministry Targets</span>
            </div>
          </section>

          {/* Heatmap Section */}
          <section className="space-y-12 pt-12 border-t border-slate-100">
             <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-100">
                    <PieChart size={24} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">Tax Matrix</h2>
                    <p className="text-slate-400 font-medium text-sm">Burden vs. Incentives across major sectors</p>
                  </div>
                </div>
            <TaxHeatmap highlights={data.tax_highlights} />
          </section>
        </div>

        {/* Footer info */}
        <div className="pt-16 pb-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-xs font-bold uppercase tracking-widest">
          <p>Data Scoped from {data.metadata.publisher} • 2082/83 Edition</p>
          <div className="flex gap-4">
              <Link href="/magazine" className="text-teal-600 hover:text-red-600 transition-colors">View Official Gazettes</Link>
              <span>•</span>
              <Link href="/tenders" className="text-teal-600 hover:text-red-600 transition-colors">Bolpatra Live</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
