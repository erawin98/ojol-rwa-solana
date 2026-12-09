let connectedWallet = null;
let liveRates = { solIdr: 0, usdcIdr: 0 };

const connectWalletBtn = document.getElementById('connectWalletBtn');
const apiKeyInput = document.getElementById('apiKeyInput');
const fetchPriceBtn = document.getElementById('fetchPriceBtn');
const rateStatus = document.getElementById('rateStatus');
const txLog = document.getElementById('txLog');

window.addEventListener('DOMContentLoaded', () => {
  const savedKey = localStorage.getItem('cg_analyst_key');
  if (savedKey) {
    apiKeyInput.value = savedKey;
    fetchCoinGeckoRates(savedKey);
  }
});

connectWalletBtn.addEventListener('click', async () => {
  try {
    const provider = window.solana || window.phantom?.solana;
    if (!provider || !provider.isPhantom) {
      alert('Phantom Wallet extension not found!');
      return;
    }
    const resp = await provider.connect();
    connectedWallet = resp.publicKey.toString();
    const shortAddr = connectedWallet.slice(0, 4) + '...' + connectedWallet.slice(-4);
    connectWalletBtn.textContent = `Connected: ${shortAddr}`;
    connectWalletBtn.style.background = '#14f195';
    connectWalletBtn.style.color = '#051b11';
    logMessage(`Wallet connected: ${connectedWallet}`);
  } catch (err) {
    alert('Wallet connection failed.');
  }
});

fetchPriceBtn.addEventListener('click', () => {
  const apiKey = apiKeyInput.value.trim();
  if (!apiKey) {
    alert('Please paste your CoinGecko Analyst API Key first.');
    return;
  }
  localStorage.setItem('cg_analyst_key', apiKey);
  fetchCoinGeckoRates(apiKey);
});

async function fetchCoinGeckoRates(apiKey) {
  rateStatus.textContent = 'Status (v5.0): Syncing...';
  rateStatus.style.color = '#f59e0b';

  try {
    const response = await fetch('/api/prices', {
      method: 'GET',
      headers: { 'x-cg-pro-api-key': apiKey }
    });

    const rawText = await response.text();
    let data;
    try {
      data = JSON.parse(rawText);
    } catch (e) {
      throw new Error(`HTTP ${response.status} | Isi balasan: ${rawText.replace(/<[^>]*>/g, ' ').trim().slice(0, 140)}`);
    }

    if (!response.ok || data.error) {
      throw new Error(data.error || `HTTP ${response.status}`);
    }

    liveRates.solIdr = data.solana.idr;
    liveRates.usdcIdr = data['usd-coin'].idr;

    document.getElementById('solIdrRate').textContent = `Rp ${liveRates.solIdr.toLocaleString('id-ID')}`;
    document.getElementById('usdcIdrRate').textContent = `Rp ${liveRates.usdcIdr.toLocaleString('id-ID')}`;

    const ojolIdr = 1250000;
    document.getElementById('ojolUsdcPrice').textContent = `${(ojolIdr / liveRates.usdcIdr).toFixed(2)} USDC`;
    document.getElementById('ojolSolPrice').textContent = `${(ojolIdr / liveRates.solIdr).toFixed(4)} SOL`;

    const exportIdr = 2850000;
    document.getElementById('exportUsdcPrice').textContent = `${(exportIdr / liveRates.usdcIdr).toFixed(2)} USDC`;
    document.getElementById('exportSolPrice').textContent = `${(exportIdr / liveRates.solIdr).toFixed(4)} SOL`;

    const now = new Date().toLocaleTimeString();
    rateStatus.textContent = `Status (v5.0): Live CoinGecko Analyst Oracle Active! Synced at ${now}`;
    rateStatus.style.color = '#14f195';
  } catch (error) {
    rateStatus.textContent = `Status (v5.0): ${error.message}`;
    rateStatus.style.color = '#ef4444';
  }
}

function simulateMint(productName, priceIdr) {
  if (!connectedWallet) {
    alert('Please click "Connect Phantom Wallet" first!');
    return;
  }
  if (liveRates.usdcIdr === 0) {
    alert('Please sync live prices first!');
    return;
  }
  const usdcAmount = (priceIdr / liveRates.usdcIdr).toFixed(2);
  const artisanShareIdr = (priceIdr * 0.75).toLocaleString('id-ID');
  const serialId = 'OJOL-RWA-' + Math.floor(100000 + Math.random() * 900000);
  const timestamp = new Date().toISOString();

  logMessage(`[${timestamp}] SIMULATED ON-CHAIN RWA MINT ✅
• Asset: ${productName} (Serial #${serialId})
• Minted Tokens: 1,000 $OJOLS (1:1 Physical Vault Backed)
• Buyer Wallet: ${connectedWallet}
• Live Settlement Value: Rp ${priceIdr.toLocaleString('id-ID')} (~${usdcAmount} USDC)
• Direct Artisan Payout (75%): Rp ${artisanShareIdr} allocated to Garut MSME Artisan`);
}

function logMessage(msg) {
  txLog.style.whiteSpace = 'pre-line';
  txLog.textContent = msg;
}
