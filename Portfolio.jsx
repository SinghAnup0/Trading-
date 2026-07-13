import React from 'react';
import { STOCKS_BY_TICKER } from './lib/stocks';

export default function Portfolio({ portfolio, livePrices }) {
  const entries = Object.entries(portfolio);

  if (entries.length === 0) {
    return (
      <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
        <h2 className="text-lg font-bold mb-4 text-slate-300">Your Holdings</h2>
        <p className="text-slate-500 italic">No shares in your portfolio yet. Place a buy order to begin!</p>
      </div>
    );
  }

  let totalInvested = 0;
  let totalCurrent = 0;

  const rows = entries.map(([ticker, data]) => {
    const stock = STOCKS_BY_TICKER[ticker];
    const name = stock ? stock.name : ticker;
    const livePrice = livePrices[ticker]?.price ?? data.avgPrice;
    const invested = data.quantity * data.avgPrice;
    const current = data.quantity * livePrice;
    const pnl = current - invested;
    const pnlPct = invested > 0 ? (pnl / invested) * 100 : 0;

    totalInvested += invested;
    totalCurrent += current;

    return { ticker, name, ...data, livePrice, invested, current, pnl, pnlPct };
  });

  const totalPnl = totalCurrent - totalInvested;
  const totalPnlPct = totalInvested > 0 ? (totalPnl / totalInvested) * 100 : 0;

  return (
    <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
      <h2 className="text-lg font-bold mb-4 text-slate-300">Your Holdings</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase tracking-wide">
              <th className="pb-3 font-semibold">Stock</th>
              <th className="pb-3 font-semibold text-right">Qty</th>
              <th className="pb-3 font-semibold text-right">Avg</th>
              <th className="pb-3 font-semibold text-right">LTP</th>
              <th className="pb-3 font-semibold text-right">Value</th>
              <th className="pb-3 font-semibold text-right">P&L</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 text-sm">
            {rows.map((r) => (
              <tr key={r.ticker}>
                <td className="py-3">
                  <div className="font-bold text-cyan-400">{r.ticker}</div>
                  <div className="text-xs text-slate-500 truncate max-w-[120px]">{r.name}</div>
                </td>
                <td className="py-3 text-right font-mono">{r.quantity}</td>
                <td className="py-3 text-right font-mono text-slate-300">₹{r.avgPrice.toFixed(2)}</td>
                <td className="py-3 text-right font-mono">₹{r.livePrice.toFixed(2)}</td>
                <td className="py-3 text-right font-mono">₹{r.current.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                <td className={`py-3 text-right font-mono ${r.pnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {r.pnl >= 0 ? '+' : ''}₹{Math.abs(r.pnl).toFixed(2)}
                  <div className="text-xs">{r.pnlPct >= 0 ? '▲' : '▼'} {Math.abs(r.pnlPct).toFixed(2)}%</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-800 space-y-2 text-sm">
        <div className="flex justify-between text-slate-400">
          <span>Total Invested</span>
          <span className="font-mono">₹{totalInvested.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="flex justify-between text-slate-400">
          <span>Current Value</span>
          <span className="font-mono">₹{totalCurrent.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
        <div className={`flex justify-between font-bold text-lg pt-2 border-t border-slate-800/50`}>
          <span>Total P&L</span>
          <span className={`font-mono ${totalPnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {totalPnl >= 0 ? '+' : ''}₹{Math.abs(totalPnl).toFixed(2)}
            <span className="ml-2 text-sm">
              ({totalPnlPct >= 0 ? '▲' : '▼'} {Math.abs(totalPnlPct).toFixed(2)}%)
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
