'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Info } from 'lucide-react';

interface TaxHighlight {
  highlight: string;
  type: 'incentive' | 'burden';
  sector: string;
}

interface TaxHeatmapProps {
  highlights: TaxHighlight[];
}

export const TaxHeatmap: React.FC<TaxHeatmapProps> = ({ highlights }) => {
  const [filter, setFilter] = useState<'all' | 'incentive' | 'burden'>('all');

  const filtered = highlights.filter(h => filter === 'all' || h.type === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Info className="text-red-500" />
          Tax Burden & Incentive Heatmap
        </h3>
        <div className="flex gap-2 bg-neutral-900 p-1 rounded-lg border border-neutral-800">
          {(['all', 'incentive', 'burden'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
                filter === f 
                  ? 'bg-red-600 text-white shadow-lg' 
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((h, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`p-4 rounded-xl border ${
              h.type === 'incentive' 
                ? 'bg-green-950/20 border-green-900/50 hover:border-green-500' 
                : 'bg-red-950/20 border-red-900/50 hover:border-red-500'
            } transition-colors group cursor-default`}
          >
            <div className="flex justify-between items-start mb-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 group-hover:text-neutral-300 transition-colors">
                {h.sector}
              </span>
              {h.type === 'incentive' ? (
                <TrendingUp className="text-green-500 w-4 h-4" />
              ) : (
                <TrendingDown className="text-red-500 w-4 h-4" />
              )}
            </div>
            <p className="text-sm font-medium text-neutral-200 leading-relaxed">
              {h.highlight}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
