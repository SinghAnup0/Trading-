import React from 'react';

function timeAgo(dateStr) {
  const seconds = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const mins = Math.floor(seconds / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export default function TradeHistory({ trades }) {
  return (
    <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
      <h2 className="text-lg font-bold mb-4 text-slate-300">Trade History</h2>

      {trades.length === 0 ? (
        <p className="text-slate-500 italic">No trades executed yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase tracking-wide">
                <th className="pb-3 font-semibold">Time</th>
                <th className="pb-3 font-semibold">Type</th>
                <th className="pb-3 font-semibold">Stock</th>
                <th className="pb-3 font-semibold text-right">Qty</th>
                <th className="pb-3 font-semibold text-right">Price</th>
                <th className="pb-3 font-semibold text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 text-sm">
              {trades.slice(0, 20).map((t) => (
                <tr key={t.id}>
                  <td className="py-2.5 text-xs text-slate-500 whitespace-nowrap">{timeAgo(t.created_at)}</td>
                  <td className="py-2.5">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                      t.type === 'BUY' ? 'bg-emerald-950 text-emerald-400' : 'bg-rose-950 text-rose-400'
                    }`}>
                      {t.type}
                    </span>
                  </td>
                  <td className="py-2.5 font-bold text-cyan-400">{t.ticker}</td>
                  <td className="py-2.5 text-right font-mono">{t.quantity}</td>
                  <td className="py-2.5 text-right font-mono">₹{Number(t.price).toFixed(2)}</td>
                  <td className="py-2.5 text-right font-mono text-slate-300">
                    ₹{(t.quantity * Number(t.price)).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
