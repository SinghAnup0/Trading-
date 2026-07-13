import React, { useState, useMemo } from 'react';
import { STOCKS, STOCKS_BY_TICKER } from './lib/stocks';

export default function OrderForm({ livePrices, balance, onExecuteTrade, ownedTickers, ticker: initialTicker = 'TATASTEEL' }) {
  const [ticker, setTicker] = useState(initialTicker);
  const [quantity, setQuantity] = useState(1);
  const [tradeType, setTradeType] = useState('BUY');
  const [error, setError] = useState('');

  const priceData = livePrices[ticker] || { price: STOCKS_BY_TICKER[ticker].basePrice, changePct: 0 };
  const currentPrice = priceData.price;
  const totalCost = (Number(quantity) * currentPrice).toFixed(2);
  const ownedQty = ownedTickers[ticker] || 0;

  const flashed = priceData.price !== priceData.prevPrice;
  const flashClass = useMemo(() => {
    if (!flashed) return '';
    return priceData.price > priceData.prevPrice ? 'text-emerald-400' : 'text-rose-400';
  }, [flashed, priceData.price, priceData.prevPrice]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const qty = Number(quantity);
    if (!qty || qty <= 0) {
      setError('Please enter a valid quantity (1 or more).');
      return;
    }
    if (tradeType === 'BUY' && Number(totalCost) > balance) {
      setError('Insufficient virtual funds for this order.');
      return;
    }
    if (tradeType === 'SELL' && qty > ownedQty) {
      setError(`You only own ${ownedQty} shares of ${ticker}.`);
      return;
    }

    onExecuteTrade({ ticker, quantity: qty, type: tradeType, price: currentPrice });
  };

  return (
    <div className="p-6 bg-slate-900 rounded-xl shadow-lg max-w-sm border border-slate-800">
      <h2 className="text-xl font-bold mb-1 text-emerald-400">Order Ticket</h2>
      <p className="text-xs text-slate-500 mb-5">Place a simulated buy or sell order</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Buy/Sell Toggle */}
        <div className="flex rounded-lg overflow-hidden shadow-sm">
          <button
            type="button"
            className={`w-1/2 py-2.5 text-sm font-semibold transition-colors ${
              tradeType === 'BUY' ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
            onClick={() => { setTradeType('BUY'); setError(''); }}
          >
            BUY
          </button>
          <button
            type="button"
            className={`w-1/2 py-2.5 text-sm font-semibold transition-colors ${
              tradeType === 'SELL' ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
            onClick={() => { setTradeType('SELL'); setError(''); }}
          >
            SELL
          </button>
        </div>

        {/* Stock Picker */}
        <div>
          <label className="block text-xs uppercase text-slate-400 font-bold mb-1.5 tracking-wide">Stock</label>
          <select
            value={ticker}
            onChange={(e) => { setTicker(e.target.value); setError(''); }}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
          >
            {STOCKS.map((s) => (
              <option key={s.ticker} value={s.ticker}>
                {s.ticker} — {s.name}
              </option>
            ))}
          </select>
        </div>

        {/* Quantity */}
        <div>
          <label className="block text-xs uppercase text-slate-400 font-bold mb-1.5 tracking-wide">Quantity</label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => { setQuantity(e.target.value); setError(''); }}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        {/* Price Summary */}
        <div className="border-t border-slate-800 pt-4 space-y-2 text-sm">
          <div className="flex justify-between text-slate-400">
            <span>Live Price</span>
            <span className={`font-mono transition-colors duration-500 ${flashClass}`}>
              ₹{currentPrice.toFixed(2)}
              <span className={`ml-2 text-xs ${priceData.changePct >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {priceData.changePct >= 0 ? '▲' : '▼'} {Math.abs(priceData.changePct).toFixed(2)}%
              </span>
            </span>
          </div>
          {tradeType === 'SELL' && (
            <div className="flex justify-between text-slate-500 text-xs">
              <span>You own</span>
              <span>{ownedQty} shares</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-lg border-t border-slate-800 pt-3">
            <span>Estimated Total</span>
            <span className={tradeType === 'BUY' ? 'text-emerald-400 font-mono' : 'text-rose-400 font-mono'}>
              ₹{Number(totalCost).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {error && (
          <div className="text-rose-400 text-sm bg-rose-950/40 border border-rose-900/50 rounded-lg p-2.5">
            {error}
          </div>
        )}

        <button
          type="submit"
          className={`w-full py-3 rounded-lg font-bold text-slate-950 transition-all active:scale-[0.98] ${
            tradeType === 'BUY'
              ? 'bg-emerald-400 hover:bg-emerald-300'
              : 'bg-rose-400 hover:bg-rose-300'
          }`}
        >
          {tradeType === 'BUY' ? 'Buy' : 'Sell'} {quantity || 0} {ticker}
        </button>
      </form>
    </div>
  );
}
