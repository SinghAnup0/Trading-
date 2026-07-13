import React, { useState } from 'react';
import OrderForm from './OrderForm';

export default function App() {
  // Free, virtual starting cash balance in Indian Rupees (₹1 Lakh)
  const [balance, setBalance] = useState(100000.00);
  
  // Track Indian stocks owned
  const [portfolio, setPortfolio] = useState({});
  
  // A mock price for testing (e.g., Reliance stock trading around ₹2450)
  const currentMockPrice = 2450.00; 

  const handleTrade = (trade) => {
    const { ticker, quantity, type, price } = trade;
    const totalCost = quantity * price;

    setPortfolio((prevPortfolio) => {
      const updatedPortfolio = { ...prevPortfolio };
      const currentAsset = updatedPortfolio[ticker] || { quantity: 0, avgPrice: 0 };

      if (type === 'BUY') {
        setBalance((prev) => prev - totalCost);
        const newQuantity = currentAsset.quantity + quantity;
        const newAvgPrice = ((currentAsset.quantity * currentAsset.avgPrice) + totalCost) / newQuantity;
        updatedPortfolio[ticker] = { quantity: newQuantity, avgPrice: Number(newAvgPrice.toFixed(2)) };
      } else if (type === 'SELL') {
        if (!updatedPortfolio[ticker] || updatedPortfolio[ticker].quantity < quantity) {
          alert("You don't own enough shares of this stock to sell!");
          return prevPortfolio;
        }
        setBalance((prev) => prev + totalCost);
        const newQuantity = currentAsset.quantity - quantity;
        if (newQuantity === 0) {
          delete updatedPortfolio[ticker];
        } else {
          updatedPortfolio[ticker] = { ...currentAsset, quantity: newQuantity };
        }
      }
      return updatedPortfolio;
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans">
      <header className="mb-8 border-b border-slate-800 pb-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 via-white to-green-400 bg-clip-text text-transparent">
            DesiTrader Simulator
          </h1>
          <p className="text-xs text-slate-400">Paper Trading App for NSE / BSE</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 uppercase font-semibold">Available Virtual Funds</p>
          <p className="text-2xl font-mono text-emerald-400">₹{balance.toLocaleString('en-IN', {minimumFractionDigits: 2})}</p>
        </div>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
            <h2 className="text-lg font-bold mb-4 text-slate-300">Your Demat Holdings</h2>
            
            {Object.keys(portfolio).length === 0 ? (
              <p className="text-slate-500 italic">No shares in your Demat account yet. Place a buy order to begin!</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase">
                      <th className="pb-3">Stock</th>
                      <th className="pb-3">Qty</th>
                      <th className="pb-3">Avg Buy Price</th>
                      <th className="pb-3">Current Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50 text-sm">
                    {Object.entries(portfolio).map(([ticker, data]) => (
                      <tr key={ticker}>
                        <td className="py-3 font-bold text-cyan-400">{ticker}.NS</td>
                        <td className="py-3 font-mono">{data.quantity}</td>
                        <td className="py-3 font-mono">₹{data.avgPrice}</td>
                        <td className="py-3 font-mono text-emerald-400">
                          ₹{(data.quantity * currentMockPrice).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <OrderForm 
            currentPrice={currentMockPrice} 
            balance={balance} 
            onExecuteTrade={handleTrade} 
          />
        </div>
      </main>
    </div>
  );
}
