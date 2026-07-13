/*
# Create trades table for paper trading persistence

## Purpose
Stores every executed paper trade (buy/sell) so the portfolio and cash
balance can be reconstructed across page reloads. The app is single-tenant
(no sign-in), so all data is intentionally shared and accessible to the
anon-key frontend client.

## New Tables
- `trades`
  - `id` (uuid, primary key, auto-generated)
  - `ticker` (text, not null) — e.g. "TATASTEEL", "RELIANCE"
  - `quantity` (integer, not null, check > 0)
  - `price` (numeric(12,2), not null) — execution price per share in INR
  - `type` (text, not null, check IN ('BUY','SELL'))
  - `created_at` (timestamptz, defaults to now())

## Security
- RLS enabled on `trades`.
- Four CRUD policies, all scoped to `anon, authenticated` because this is
  a single-tenant app with no sign-in screen — the anon-key client must be
  able to read and write its own data.

## Notes
1. Portfolio holdings and cash balance are derived from the trade feed
   (start balance ₹1,00,000 minus net cash flow). No separate portfolio
   table is needed — a single source of truth avoids drift.
2. `price` uses numeric(12,2) for exact monetary precision.
*/

CREATE TABLE IF NOT EXISTS trades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticker text NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  price numeric(12,2) NOT NULL CHECK (price >= 0),
  type text NOT NULL CHECK (type IN ('BUY', 'SELL')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_trades_ticker ON trades(ticker);
CREATE INDEX IF NOT EXISTS idx_trades_created_at ON trades(created_at DESC);

ALTER TABLE trades ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_trades" ON trades;
CREATE POLICY "anon_select_trades" ON trades FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_trades" ON trades;
CREATE POLICY "anon_insert_trades" ON trades FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_trades" ON trades;
CREATE POLICY "anon_update_trades" ON trades FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_trades" ON trades;
CREATE POLICY "anon_delete_trades" ON trades FOR DELETE
  TO anon, authenticated USING (true);
