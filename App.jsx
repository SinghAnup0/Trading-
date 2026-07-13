import React, { useState, useEffect, useCallback, useMemo } from 'react';
import OrderForm from './OrderForm';
import StockList from './StockList';
import Portfolio from './Portfolio';
import TradeHistory from './TradeHistory';
import { supabase } from './lib/supabaseClient';
import { STARTING_BALANCE } from './lib/stocks';
import { useLivePrices } from './lib/useLivePrices';

export default function App() {
  const livePrices = useLivePrices();
  const [trades, setTrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedTicker, setSelectedTicker] = useState('TATASTEEL');

  // Load trades from Supabase on mount
  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from('trades')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        setError('Failed to load trade history: ' + error.message);
      } else {
        setTrades(data || []);
      }
      setLoading(false);
    })();
  }, []);

  // Derive portfolio and balance from the trade feed — single source of truth
  const { portfolio, balance } = useMemo(() => {
    let bal = STARTING_BALANCE;
    const holdings = {};

    for (const t of trades) {
      const total = t.quantity * Number(t.price);

      if (t.type === 'BUY') {
        bal -= total;
        const cur = holdings[t.ticker] || { quantity: 0, avgPrice: 0 };
        const newQty = cur.quantity + t.quantity;
        const newAvg = ((cur.quantity * cur.avgPrice) + total) / newQty;
        holdings[t.ticker] = { quantity: newQty, avgPrice: Number(newAvg.toFixed(2)) };
      } else if (t.type === 'SELL') {
        bal += total;
        const cur = holdings[t.ticker];
        if (!cur) continue;
        const newQty = cur.quantity - t.quantity;
        if (newQty <= 0) {
          delete holdings[t.ticker];
        } else {
          holdings[t.ticker] = { ...cur, quantity: newQty };
        }
      }
    }

    return { portfolio: holdings, balance: bal };
  }, [trades]);

  // Owned quantities map for quick lookup in OrderForm
  const ownedTickers = useMemo(() => {
    const m = {};
    for (const [ticker, data] of Object.entries(portfolio)) {
      m[ticker] = data.quantity;
    }
    return m;
  }, [portfolio]);

  const handleTrade = useCallback(async (trade) => {
    const { ticker, quantity, type, price } = trade;

    const { data, error } = await supabase
      .from('trades')
      .insert({ ticker, quantity, price, type })
      .select()
      .single();

    if (error) {
      setError('Trade failed: ' + error.message);
      return;
    }

    setError('');
    setTrades((prev) => [...prev, data]);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-slate-400 animate-pulse">Loading your trading desk…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans">
      <header className="mb-8 border-b border-slate-800 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-400 via-white to-green-400 bg-clip-text text-transparent">
            DesiTrader Simulator
          </h1>
          <p className="text-xs text-slate-400 mt-1">Paper Trading App for NSE / BSE · Live simulated prices</p>
        </div>
        <div className="flex gap-6">
          <div className="text-right">
            <p className="text-xs text-slate-400 uppercase font-semibold tracking-wide">Available Cash</p>
            <p className="text-2xl font-mono text-emerald-400">₹{balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
          </div>
        </div>
      </header>

      {error && (
        <div className="mb-6 text-rose-300 text-sm bg-rose-950/40 border border-rose-900/50 rounded-lg p-3">
          {error}
        </div>
      )}

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Market watch + Trade history */}
        <div className="lg:col-span-4 space-y-6">
          <StockList
            livePrices={livePrices}
            onSelect={setSelectedTicker}
            selectedTicker={selectedTicker}
          />
          <TradeHistory trades={trades} />
        </div>

        {/* Center column: Portfolio */}
        <div className="lg:col-span-5 space-y-6">
          <Portfolio portfolio={portfolio} livePrices={livePrices} />
        </div>

        {/* Right column: Order ticket */}
        <div className="lg:col-span-3">
          <div className="sticky top-4">
            <OrderForm
              livePrices={livePrices}
              balance={balance}
              onExecuteTrade={handleTrade}
              ownedTickers={ownedTickers}
              key={selectedTicker}
              ticker={selectedTicker}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
