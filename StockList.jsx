import React, { useMemo } from 'react';
import { STOCKS } from './lib/stocks';

export default function StockList({ livePrices, onSelect, selectedTicker }) {
  const sorted = useMemo(() => {
    return [...STOCKS].sort((a, b) => a.ticker.localeCompare(b.ticker));
  }, []);

  return (
    <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
      <h2 className="text-lg font-bold mb-1 text-slate-300 flex items-center gap-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        Market Watch
      </h2>
      <p className="text-xs text-slate-500 mb-4">Live simulated prices · NSE</p>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase tracking-wide">
              <th className="pb-3 font-semibold">Stock</th>
              <th className="pb-3 font-semibold text-right">Price</th>
              <th className="pb-3 font-semibold text-right">Change</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 text-sm">
            {sorted.map((s) => {
              const pd = livePrices[s.ticker] || { price: s.basePrice, changePct: 0, prevPrice: s.basePrice };
              const up = pd.changePct >= 0;
              const flashed = pd.price !== pd.prevPrice;
              const flash = flashed ? (pd.price > pd.prevPrice ? 'text-emerald-300' : 'text-rose-300') : 'text-white';
              const isSelected = selectedTicker === s.ticker;

              return (
                <tr
                  key={s.ticker}
                  onClick={() => onSelect(s.ticker)}
                  className={`cursor-pointer transition-colors ${isSelected ? 'bg-slate-800/60' : 'hover:bg-slate-800/30'}`}
                >
                  <td className="py-3">
                    <div className="font-bold text-cyan-400">{s.ticker}</div>
                    <div className="text-xs text-slate-500 truncate max-w-[140px]">{s.name}</div>
                  </td>
                  <td className={`py-3 text-right font-mono transition-colors duration-500 ${flash}`}>
                    ₹{pd.price.toFixed(2)}
                  </td>
                  <td className={`py-3 text-right font-mono text-xs ${up ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {up ? '▲' : '▼'} {Math.abs(pd.changePct).toFixed(2)}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
