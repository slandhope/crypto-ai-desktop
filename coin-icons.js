// Brand coin marks. Replaces the raw unicode glyphs (₿ Ξ ⬡ ✕ 🐸) that were
// used as coin icons — several symbols collided (BNB and LINK were both ⬡).

(function () {
  // Kept flat and explicit so adding a coin is a one-line change.
  const COINS = {
    BTC:   { a: '#f7a13a', b: '#e8860d', glyph: '₿' },
    ETH:   { a: '#8a92b2', b: '#5b6488', shape: 'eth' },
    SOL:   { a: '#9945ff', b: '#14f195', shape: 'sol' },
    BNB:   { a: '#f8d64e', b: '#e0aa10', shape: 'bnb', ink: '#2a2104' },
    XRP:   { a: '#4d5967', b: '#23292f', shape: 'xrp' },
    DOGE:  { a: '#d6b95c', b: '#b99326', glyph: 'Ð', ink: '#2b2204' },
    AVAX:  { a: '#f0525a', b: '#d0303a', shape: 'avax' },
    LINK:  { a: '#4a7bf7', b: '#2a5ada', shape: 'link' },
    ARB:   { a: '#3d7fd6', b: '#1b4f9c', shape: 'arb' },
    PEPE:  { a: '#5ec45e', b: '#2f8c34', shape: 'pepe' },
    MATIC: { a: '#a06ef0', b: '#7b3fe4', shape: 'arb' },
    ADA:   { a: '#4a7bd6', b: '#0d3b8f', glyph: '₳' },
    DOT:   { a: '#f06ba8', b: '#d4237f', glyph: '●' },
    LTC:   { a: '#9aa6b2', b: '#61707f', glyph: 'Ł' },
    TRX:   { a: '#f05a5a', b: '#c62f2f', glyph: 'T' },
    ATOM:  { a: '#4a5f9e', b: '#2b3a6b', glyph: '⚛' },
    NEAR:  { a: '#7d8894', b: '#3d4650', glyph: 'N' },
    APT:   { a: '#4fd1c5', b: '#1c9c92', glyph: 'A' },
    SUI:   { a: '#5aa8f0', b: '#2b7fd4', glyph: 'S' },
    SHIB:  { a: '#f0913a', b: '#d2560f', glyph: 'S' },
    WIF:   { a: '#d8a86a', b: '#a8712f', glyph: 'W' },
    BONK:  { a: '#f5b73a', b: '#d68a0c', glyph: 'B' },
    USDT:  { a: '#3ec7a0', b: '#26a17b', glyph: '₮' },
    USDC:  { a: '#4a90e2', b: '#2775ca', glyph: '$' },
  };

  // Deterministic hue so unknown/custom tickers still get a stable, non-grey mark.
  function fallbackColors(sym) {
    let h = 0;
    for (let i = 0; i < sym.length; i++) h = (h * 31 + sym.charCodeAt(i)) % 360;
    return { a: `hsl(${h} 72% 62%)`, b: `hsl(${(h + 28) % 360} 68% 44%)` };
  }

  const SHAPES = {
    eth: `<path d="M12 4.2 6.9 12.3 12 15.3l5.1-3z" fill="#fff" opacity=".95"/>
          <path d="M12 16.5 6.9 13.5 12 20.3l5.1-6.8z" fill="#fff" opacity=".7"/>`,
    sol: `<path d="M7.6 7.4h9.9l-2.3 2.4H5.3z" fill="#fff" opacity=".95"/>
          <path d="M5.3 11.1h9.9l2.3 2.4H7.6z" fill="#fff" opacity=".8"/>
          <path d="M7.6 14.8h9.9l-2.3 2.4H5.3z" fill="#fff" opacity=".95"/>`,
    bnb: `<path d="M12 5.6 8.1 9.5l1.7 1.7L12 9l2.2 2.2 1.7-1.7z" fill="currentColor"/>
          <path d="M12 15 9.8 12.8 8.1 14.5 12 18.4l3.9-3.9-1.7-1.7z" fill="currentColor"/>
          <circle cx="12" cy="12" r="1.9" fill="currentColor"/>`,
    xrp: `<path d="M7 6.4c1.4 2.6 3 3.9 5 3.9s3.6-1.3 5-3.9" stroke="#fff" stroke-width="1.7"
            fill="none" stroke-linecap="round"/>
          <path d="M7 17.6c1.4-2.6 3-3.9 5-3.9s3.6 1.3 5 3.9" stroke="#fff" stroke-width="1.7"
            fill="none" stroke-linecap="round"/>`,
    avax: `<path d="M12 5.6 19 18h-4.2L12 12.9 9.2 18H5z" fill="#fff" opacity=".95"/>`,
    link: `<path d="M12 4.7 18.4 8.4v7.2L12 19.3 5.6 15.6V8.4z" fill="none" stroke="#fff"
            stroke-width="1.8" stroke-linejoin="round"/>`,
    arb: `<path d="M12 5 18.5 16.8h-3.1L12 10.6 8.6 16.8H5.5z" fill="#fff" opacity=".9"/>
          <circle cx="12" cy="18" r="1.1" fill="#fff" opacity=".9"/>`,
    pepe: `<circle cx="9.3" cy="10" r="2.5" fill="#fff"/>
           <circle cx="15" cy="10" r="2.5" fill="#fff"/>
           <circle cx="9.3" cy="10.4" r="1.1" fill="#14290f"/>
           <circle cx="15" cy="10.4" r="1.1" fill="#14290f"/>
           <path d="M7.6 15.2c1.6 1.7 3 2.5 4.4 2.5s2.8-.8 4.4-2.5" stroke="#14290f"
             stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
  };

  function coinIconSvg(symbol, size) {
    const sym = String(symbol || '').toUpperCase();
    const s = size || 18;
    const def = COINS[sym] || fallbackColors(sym);
    const id = `cg-${sym}-${Math.random().toString(36).slice(2, 7)}`;
    const ink = def.ink || '#fff';

    let inner;
    if (def.shape && SHAPES[def.shape]) {
      inner = SHAPES[def.shape];
    } else {
      const label = def.glyph || sym.slice(0, 2);
      const fontSize = label.length > 1 ? 9 : 12;
      inner = `<text x="12" y="12" text-anchor="middle" dominant-baseline="central"
        font-size="${fontSize}" font-weight="700"
        font-family="-apple-system, Segoe UI, Roboto, sans-serif" fill="${ink}">${label}</text>`;
    }

    return `<svg class="coin-ico" width="${s}" height="${s}" viewBox="0 0 24 24"
      style="color:${ink}" aria-hidden="true">
      <defs>
        <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${def.a}"/>
          <stop offset="1" stop-color="${def.b}"/>
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="11" fill="url(#${id})"/>
      <circle cx="12" cy="12" r="11" fill="none" stroke="#fff" stroke-opacity=".22"/>
      <path d="M12 1a11 11 0 0 1 11 11A11 11 0 0 0 12 6 11 11 0 0 0 1 12 11 11 0 0 1 12 1z"
        fill="#fff" opacity=".14"/>
      ${inner}
    </svg>`;
  }

  // Rewrites any coin button/chip that still carries a raw unicode glyph.
  function upgradeCoinButtons(root) {
    const scope = root || document;
    scope.querySelectorAll('.coin-btn[data-coin]').forEach(btn => {
      if (btn.dataset.icoDone) return;
      const sym = btn.dataset.coin.toUpperCase();
      btn.dataset.icoDone = '1';
      btn.innerHTML = `${coinIconSvg(sym, 16)}<span class="coin-lbl">${sym}</span>`;
    });
  }

  window.coinIconSvg = coinIconSvg;
  window.upgradeCoinButtons = upgradeCoinButtons;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => upgradeCoinButtons());
  } else {
    upgradeCoinButtons();
  }
})();
