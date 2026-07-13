import React, { useState } from 'react';

export default function OrderForm({ currentPrice, onExecuteTrade, balance }) {
  const [ticker, setTicker] = useState('RELIANCE');
  const [quantity, setQuantity] = useState(1);
  const [tradeType, setTradeType] = useState('BUY');

  const totalCost = (quantity * currentPrice).toFixed(2);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (quantity <= 0) return alert("Please enter a valid quantity");
    
    if (tradeType === 'BUY' && totalCost > balance) {
      return alert("बिलकुल पैसे नहीं हैं! (Insufficient funds!)");
    }

    onExecuteTrade({
      ticker: ticker.toUpperCase(),
      quantity: Number(quantity),
      type: tradeType,
      price: currentPrice
    });
  };

  return (
    <div className="p-6 bg-slate-900 text-white rounded-xl shadow-md max-w-sm border border-slate-800">
      <h2 className="text-xl font-bold mb-4 text-emerald-400">NSE / BSE Order Book</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Buy/Sell Button Toggles */}
        <div className="flex rounded-md shadow-sm">
          <button
            type="button"
            className={`w-1/2 py-2 text-sm font-semibold rounded-l-md transition-colors ${tradeType === 'BUY' ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-400'}`}
            onClick={() => setTradeType('BUY')}
          >
            Buy
          </button>
          <button
            type="button"
            className={`w-1/2 py-2 text-sm font-semibold rounded-r-md transition-colors ${tradeType === 'SELL' ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-400'}`}
            onClick={() => setTradeType('SELL')}
          >
            Sell
          </button>
        </div>

        {/* Stock Ticker input */}
        <div>
          <label className="block text-xs uppercase text-slate-400 font-bold mb-1">Stock Ticker (e.g., TATASTEEL)</label>
          <input
            type="text"
            value={ticker}
            onChange={(e) => setTicker(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Quantity Input */}
        <div>
          <label className="block text-xs uppercase text-slate-400 font-bold mb-1">Quantity of Shares</label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Price Breakdown */}
        <div className="border-t border-slate-800 pt-3 text-sm space-y-1">
          <div className="flex justify-between text-slate-400">
            <span>Market Price:</span>
            <span>₹{currentPrice}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t border-slate-800 pt-2">
            <span>Estimated Total:</span>
            <span className={tradeType === 'BUY' ? 'text-emerald-400' : 'text-rose-400'}>₹{totalCost}</span>
          </div>
        </div>

        <button
          type="submit"
          className={`w-full py-3 rounded-lg font-bold text-black transition-transform active:scale-95 ${tradeType === 'BUY' ? 'bg-emerald-400 hover:bg-emerald-300' : 'bg-rose-400 hover:bg-rose-300'}`}
        >
          Execute Trade
        </button>
      </form>
    </div>
  );
}
