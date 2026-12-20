const SECTORS = [
    [
        { symbol: "AAPL", name: "Apple Inc." },
        { symbol: "MSFT", name: "Microsoft Corp." },
        { symbol: "NVDA", name: "NVIDIA Corp." },
        { symbol: "GOOGL", name: "Alphabet Inc." },
        { symbol: "META", name: "Meta Platforms Inc." },
        { symbol: "AVGO", name: "Broadcom Inc." },
        { symbol: "ORCL", name: "Oracle Corp." },
        { symbol: "AMD", name: "Advanced Micro Devices Inc." }
    ],
    [
        { symbol: "AMZN", name: "Amazon.com Inc." },
        { symbol: "TSLA", name: "Tesla Inc." },
        { symbol: "WMT", name: "Walmart Inc." },
        { symbol: "COST", name: "Costco Wholesale Corp." },
        { symbol: "NKE", name: "NIKE Inc." },
        { symbol: "MCD", name: "McDonald's Corp." },
        { symbol: "SBUX", name: "Starbucks Corp." },
        { symbol: "HD", name: "Home Depot Inc." }
    ],
    [
        { symbol: "JPM", name: "JPMorgan Chase & Co." },
        { symbol: "V", name: "Visa Inc." },
        { symbol: "MA", name: "Mastercard Inc." },
        { symbol: "BAC", name: "Bank of America Corp." },
        { symbol: "GS", name: "Goldman Sachs Group Inc." },
        { symbol: "MS", name: "Morgan Stanley" },
        { symbol: "BLK", name: "BlackRock Inc." },
        { symbol: "PYPL", name: "PayPal Holdings Inc." }
    ],
    [
        { symbol: "LLY", name: "Eli Lilly and Co." },
        { symbol: "UNH", name: "UnitedHealth Group Inc." },
        { symbol: "JNJ", name: "Johnson & Johnson" },
        { symbol: "ABBV", name: "AbbVie Inc." },
        { symbol: "MRK", name: "Merck & Co. Inc." },
        { symbol: "PFE", name: "Pfizer Inc." },
        { symbol: "TMO", name: "Thermo Fisher Scientific Inc." },
        { symbol: "ABT", name: "Abbott Laboratories" }
    ],
    [
        { symbol: "XOM", name: "Exxon Mobil Corp." },
        { symbol: "CVX", name: "Chevron Corp." },
        { symbol: "COP", name: "ConocoPhillips" },
        { symbol: "SLB", name: "SLB" },
        { symbol: "NEE", name: "NextEra Energy Inc." },
        { symbol: "DUK", name: "Duke Energy Corp." },
        { symbol: "SO", name: "Southern Co." },
        { symbol: "BP", name: "BP p.l.c." }
    ],
    [
        { symbol: "CAT", name: "Caterpillar Inc." },
        { symbol: "GE", name: "GE Aerospace" },
        { symbol: "HON", name: "Honeywell International Inc." },
        { symbol: "UPS", name: "United Parcel Service Inc." },
        { symbol: "BA", name: "Boeing Co." },
        { symbol: "LMT", name: "Lockheed Martin Corp." },
        { symbol: "RTX", name: "RTX Corp." },
        { symbol: "DE", name: "Deere & Co." }
    ],
    [
        { symbol: "CRM", name: "Salesforce Inc." },
        { symbol: "ADBE", name: "Adobe Inc." },
        { symbol: "NOW", name: "ServiceNow Inc." },
        { symbol: "INTU", name: "Intuit Inc." },
        { symbol: "PANW", name: "Palo Alto Networks Inc." },
        { symbol: "CRWD", name: "CrowdStrike Holdings Inc." },
        { symbol: "SNOW", name: "Snowflake Inc." },
        { symbol: "PLTR", name: "Palantir Technologies Inc." }
    ],
    [
        { symbol: "NFLX", name: "Netflix Inc." },
        { symbol: "DIS", name: "Walt Disney Co." },
        { symbol: "CMCSA", name: "Comcast Corp." },
        { symbol: "T", name: "AT&T Inc." },
        { symbol: "VZ", name: "Verizon Communications Inc." },
        { symbol: "TMUS", name: "T-Mobile US Inc." },
        { symbol: "SPOT", name: "Spotify Technology S.A." },
        { symbol: "WBD", name: "Warner Bros. Discovery Inc." }
    ]
];

const FALLBACK_CHANGES = {
    AAPL: 1.42, MSFT: 0.85, NVDA: 3.18, GOOGL: -0.64, META: 1.95, AVGO: 2.10, ORCL: -0.45, AMD: -1.32,
    AMZN: 1.12, TSLA: -2.40, WMT: 0.54, COST: 0.91, NKE: -1.15, MCD: 0.38, SBUX: -0.72, HD: 0.67,
    JPM: 1.05, V: 0.78, MA: 0.92, BAC: -0.51, GS: 1.64, MS: 0.88, BLK: 1.21, PYPL: -1.85,
    LLY: 2.34, UNH: -0.93, JNJ: 0.29, ABBV: 0.74, MRK: -0.41, PFE: -1.08, TMO: 1.16, ABT: 0.49,
    XOM: 0.76, CVX: -0.42, COP: 1.14, SLB: -0.88, NEE: 0.95, DUK: 0.31, SO: 0.44, BP: -0.65,
    CAT: 1.52, GE: 2.08, HON: 0.61, UPS: -1.19, BA: -1.75, LMT: 0.89, RTX: 1.03, DE: 0.47,
    CRM: 1.34, ADBE: -0.91, NOW: 1.78, INTU: 0.64, PANW: 2.25, CRWD: 2.67, SNOW: -1.48, PLTR: 3.45,
    NFLX: 1.88, DIS: -0.57, CMCSA: 0.22, T: 0.41, VZ: -0.33, TMUS: 0.96, SPOT: 2.12, WBD: -1.94
};

const FALLBACK_PRICES = {
    AAPL: 225, MSFT: 420, NVDA: 135, GOOGL: 175, META: 580, AVGO: 170, ORCL: 165, AMD: 145,
    AMZN: 205, TSLA: 250, WMT: 85, COST: 910, NKE: 78, MCD: 295, SBUX: 98, HD: 400,
    JPM: 225, V: 290, MA: 510, BAC: 42, GS: 520, MS: 115, BLK: 980, PYPL: 80,
    LLY: 890, UNH: 580, JNJ: 155, ABBV: 195, MRK: 105, PFE: 28, TMO: 560, ABT: 115,
    XOM: 118, CVX: 155, COP: 108, SLB: 44, NEE: 78, DUK: 112, SO: 88, BP: 31,
    CAT: 385, GE: 180, HON: 215, UPS: 132, BA: 155, LMT: 540, RTX: 122, DE: 410,
    CRM: 320, ADBE: 510, NOW: 950, INTU: 630, PANW: 380, CRWD: 345, SNOW: 130, PLTR: 65,
    NFLX: 820, DIS: 112, CMCSA: 42, T: 22, VZ: 43, TMUS: 235, SPOT: 450, WBD: 10
};

const MARKET_CAPS = {
    // Tech & AI
    AAPL: "$4.80T", MSFT: "$3.16T", NVDA: "$2.90T", GOOGL: "$3.20T",
    META: "$1.71T", AVGO: "$1.70T", ORCL: "$341B", AMD: "$701B",
    // Consumer & Retail
    AMZN: "$2.75T", TSLA: "$1.45T", WMT: "$957B", COST: "$452B",
    NKE: "$115B", MCD: "$201B", SBUX: "$110B", HD: "$331B",
    // Finance & Payments
    JPM: "$777B", V: "$781B", MA: "$560B", BAC: "$307B",
    GS: "$224B", MS: "$249B", BLK: "$155B", PYPL: "$82B",
    // Healthcare
    LLY: "$1.20T", UNH: "$304B", JNJ: "$617B", ABBV: "$496B",
    MRK: "$335B", PFE: "$155B", TMO: "$246B", ABT: "$205B",
    // Energy & Utilities
    XOM: "$604B", CVX: "$376B", COP: "$140B", SLB: "$65B",
    NEE: "$160B", DUK: "$90B", SO: "$95B", BP: "$85B",
    // Industrials & Aerospace
    CAT: "$243B", GE: "$341B", HON: "$145B", UPS: "$115B",
    BA: "$115B", LMT: "$130B", RTX: "$271B", DE: "$118B",
    // Cloud & Cybersecurity
    CRM: "$147B", ADBE: "$83B", NOW: "$88B", INTU: "$77B",
    PANW: "$363B", CRWD: "$240B", SNOW: "$104B", PLTR: "$433B",
    // Media & Telecom
    NFLX: "$241B", DIS: "$224B", CMCSA: "$150B", T: "$160B",
    VZ: "$198B", TMUS: "$265B", SPOT: "$92B", WBD: "$25B"
};

const API_key = "ESZ0eWODUe9RCcEpjjEfNDb0MwhDXJZo";
const Twelve_key = "bcf86a3529c34a00acb2201114b2c6e8";
const Finnhub = "dcgs3khr01qjuu3nlec0dcgs3khr01qjuu3nlecg";

// Always fetches fresh prices from Twelve Data (no localStorage cache)
async function getCachedPrices(symbols) {
    const result = {};

    try {
        const res = await fetch(`https://api.twelvedata.com/price?symbol=${symbols.join(",")}&apikey=${Twelve_key}`);
        if (res.ok) {
            const data = await res.json();
            symbols.forEach((sym) => {
                const p = parseFloat(symbols.length === 1 ? data.price : data[sym]?.price);
                result[sym] = p || FALLBACK_PRICES[sym] || 0;
            });
            return result;
        }
    } catch (err) {
        console.warn(