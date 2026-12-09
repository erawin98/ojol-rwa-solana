# Ojol RWA ($OJOLS) — Phygital Leather Jacket Protocol on Solana

**Ojol RWA ($OJOLS)** is a Real-World Asset (RWA) phygital commerce and transparency portal built on **Solana** and powered by the **CoinGecko Analyst API**. 

Designed to empower Indonesian Micro, Small, and Medium Enterprises (MSMEs / UMKM)—specifically local leather jacket artisans in Garut and online motorcycle taxi drivers (*ojol*)—the platform bridges physical craftsmanship with global decentralized liquidity.

## Key Features
1. **Live Market Oracle (CoinGecko Analyst API):** Fetches real-time `SOL/IDR` and `USDC/IDR` exchange rates via a lightweight Node.js backend proxy to automatically calculate transparent local and international export pricing without manual FX markups.
2. **Phygital MSME Catalog:** Showcases two tokenized physical tiers:
   - *Ojol Street Rider Jacket* (Local utility uniform with NFC verification)
   - *Garut Heritage Export Jacket* (Export-grade sheepskin leather backed 1:1 by physical vault inventory)
3. **Solana Phantom Wallet Integration & RWA Mint Simulation:** Connects seamlessly to Phantom Wallet to simulate minting 1,000 `$OJOLS` RWA tokens per jacket.
4. **On-Chain Profit Sharing Transparency:** Automatically allocates **75%** of settlement value directly to local leather artisans, **15%** to raw materials & NFC verification, and **10%** to the Ojol driver community treasury.

## How to Run Locally
1. Clone this repository.
2. Run the local Node.js server:
   ```bash
   node server.js
   ```
3. Open `http://localhost:4500` in your browser.
4. Paste your **CoinGecko Analyst API Key** in the local input field (stored strictly in browser `localStorage`, never exposed in source code) and click **Sync Live Prices**.

## Built By
- **Era Winarso** — Author of *An Ojol's Web3 Journal* & Independent RWA Researcher (Indonesia)
- **X (Twitter):** [@maswinars](https://x.com)
