import { useState, useEffect, useRef, useCallback } from 'react';
import { STOCKS } from './stocks';

// Simulates live market prices using a random walk around each stock's
// base price. Prices tick every 3 seconds with small percentage moves,
// giving the UI a live-trading feel without an external data feed.
//
// Returns a map: { TICKER: { price, prevPrice, changePct } }

const TICK_INTERVAL = 3000;
const MAX_DRIFT = 0.12; // cap how far a price can drift from base (12%)

function clampPrice(price, base) {
  const lower = base * (1 - MAX_DRIFT);
  const upper = base * (1 + MAX_DRIFT);
  return Math.min(Math.max(price, lower), upper);
}

export function useLivePrices() {
  // Seed initial prices from the catalog base prices
  const [prices, setPrices] = useState(() => {
    const initial = {};
    for (const s of STOCKS) {
      initial[s.ticker] = {
        price: s.basePrice,
        prevPrice: s.basePrice,
        changePct: 0,
      };
    }
    return initial;
  });

  const baseRef = useRef(
    STOCKS.reduce((acc, s) => {
      acc[s.ticker] = s.basePrice;
      return acc;
    }, {})
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setPrices((prev) => {
        const next = {};
        for (const s of STOCKS) {
          const cur = prev[s.ticker].price;
          const base = baseRef.current[s.ticker];
          // Random walk: ±0.4% per tick, pulled gently back toward base
          const drift = (Math.random() - 0.5) * 0.008;
          const meanReversion = (base - cur) / base * 0.05;
          let newPrice = cur * (1 + drift + meanReversion);
          newPrice = clampPrice(newPrice, base);

          const changePct = ((newPrice - base) / base) * 100;
          next[s.ticker] = {
            price: Number(newPrice.toFixed(2)),
            prevPrice: cur,
            changePct: Number(changePct.toFixed(2)),
          };
        }
        return next;
      });
    }, TICK_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  return prices;
}
