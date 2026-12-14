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
    ]
];

const FALLBACK_CHANGES = {
    AAPL: 1.42, MSFT: 0.85, NVDA: 3.18, GOOGL: -0.64, META: 1.95, AVGO: 2.10, ORCL: -0.45, AMD: -1.32,
    AMZN: 1.12, TSLA: -2.40, WMT: 0.54, COST: 0.91, NKE: -1.15, MCD: 0.38, SBUX: -0.72, HD: 0.67,
    JPM: 1.05, V: 0.78, MA: 0.92, BAC: -0.51, GS: 1.64, MS: 0.88, BLK: 1.21, PYPL: -1.85,
    LLY: 2.34, UNH: -0.93, JNJ: 0.29, ABBV: 0.74, MRK: -0.41, PFE: -1.08, TMO: 1.16, ABT: 0.49
};

const FALLBACK_PRICES = {
    AAPL: 225, MSFT: 420, NVDA: 135, GOOGL: 175, META: 580, AVGO: 170, ORCL: 165, AMD: 145,
    AMZN: 205, TSLA: 250, WMT: 85, COST: 910, NKE: 78, MCD: 295, SBUX: 98, HD: 400,
    JPM: 225, V: 290, MA: 510, BAC: 42, GS: 520, MS: 115, BLK: 980, PYPL: 80,
    LLY: 890, UNH: 580, JNJ: 155, ABBV: 195, MRK: 105, PFE: 28, TMO: 560, ABT: 115
};

const API_key = "ESZ0eWODUe9RCcEpjjEfNDb0MwhDXJZo";
const Twelve_key = "bcf86a3529c34a00acb2201114b2c6e8";
const PRICE_CACHE_KEY = "priceCache";
const CACHE_TTL = 15 * 60 * 1000; // 15 minutes cache

// Reusable price cache helper for both Invest and Sell
async function getCachedPrices(symbols) {
    const cache = JSON.parse(localStorage.getItem(PRICE_CACHE_KEY) || "{}");
    const now = Date.now();
    const missing = symbols.filter((sym) => !cache[sym] || now - cache[sym].time > CACHE_TTL);

    if (missing.length > 0) {
        try {
            // Uncomment the 4 lines below once to fetch & save live prices into priceCache:
            // const res = await fetch(`https://api.twelvedata.com/price?symbol=${missing.join(",")}&apikey=${Twelve_key}`);
            // if (res.ok) {
            //     const data = await res.json();
            //     missing.forEach((sym) => {
            //         const p = parseFloat(missing.length === 1 ? data.price : data[sym]?.price);
            //         if (p) cache[sym] = { price: p, time: now };
            //     });
            //     localStorage.setItem(PRICE_CACHE_KEY, JSON.stringify(cache));
            // }
        } catch (err) {
            console.warn("Using cached/fallback prices");
        }
    }

    const result = {};
    symbols.forEach((sym) => {
        result[sym] = cache[sym]?.price || FALLBACK_PRICES[sym] || 0;
    });
    return result;
}

const navList = document.querySelectorAll("nav ul li:has(a)");
gsap.from(navList, {
    y: 20,
    opacity: 0,
    duration: 0.5,
    stagger: 0.1
});

gsap.to(navList, {
    x: 150,
});

const headerContainer = document.querySelector("header .container");

headerContainer.addEventListener("mousemove", (e) => {
    const rect = headerContainer.getBoundingClientRect();

    gsap.to(headerContainer, {
        "--gx": `${e.clientX - rect.left}px`,
        "--gy": `${e.clientY - rect.top}px`,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto"
    });
});

const dashboard = document.querySelector(".dashboard");
const sectors = document.querySelector(".sectors");
const forecast = document.querySelector(".forecast");

const BalanceSpan = document.querySelector("nav ul li:has(span)");
const navLinks = [...navList].filter((li) => li !== BalanceSpan);

function syncNavState(instant = false) {
    const duration = instant ? 0 : 0.35;

    if (navList[0].classList.contains("active")) {
        gsap.to(BalanceSpan, { autoAlpha: 0, duration, overwrite: "auto" });
        gsap.to(navLinks, { x: 180, duration, ease: "power2.out", overwrite: "auto" });
    } else {
        gsap.to(BalanceSpan, { autoAlpha: 1, duration, overwrite: "auto" });
        gsap.to(navLinks, { x: 0, duration, ease: "power2.out", overwrite: "auto" });
    }
}
syncNavState(true);

navList.forEach((li) => {
    li.addEventListener("click", () => {
        if (li === BalanceSpan) return;

        navList.forEach((item) => item.classList.remove("active"));
        dashboard.style.display = "none";
        sectors.style.display = "none";
        forecast.style.display = "none";

        li.classList.add("active");

        if (li.className.includes("dash")) {
            dashboard.style.display = "block";
            window.location.hash = "dash";
            ScrollTrigger.refresh();
        } else if (li.className.includes("sec")) {
            sectors.style.display = "block";
            window.location.hash = "sec";
        } else {
            forecast.style.display = "block";
            window.location.hash = "forecast";
        }

        syncNavState(false);
    });
});

window.addEventListener("load", () => {
    const currentTab = window.location.hash.replace("#", "") || "dash";
    const activeBtn = [...navList].find((li) => li.className.includes(currentTab));

    if (activeBtn) {
        activeBtn.click();
    }
});

let shares = JSON.parse(localStorage.getItem("shares")) || [];
let ulShares = document.querySelector(".dashboard .box.shares ul");

function animateScroll() {
    const scroller = document.querySelector(".shares ul");
    const items = document.querySelectorAll(".shares ul li:not(:first-child):not(.empty)");
    if (!scroller || !items.length) return;
    if (items) {
        items.forEach((i) => {
            gsap.fromTo(i,
                {
                    x: 10,
                    opacity: 0.5
                },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.3,
                    immediateRender: false,
                    scrollTrigger: {
                        trigger: i,
                        scroller: scroller,
                        start: "top 95%",
                    }
                }
            )
        })
    }
}

animateScroll();

if (localStorage.getItem("balance") === null) {
    localStorage.setItem("balance", 100000);
}

let balance = Number(localStorage.getItem("balance"));

const idx = (new Date().getDay() + 6) % 7;

let history;
try {
    history = JSON.parse(localStorage.getItem("balanceHistory"));
} catch {
    history = null;
}

let savedHistory = history && idx >= history.lastDay ? history.values : [];


for (let i = 0; i <= idx; i++) {
    if (savedHistory[i] == null) {
        savedHistory[i] = i > 0 ? savedHistory[i - 1] : balance;
    }
}



savedHistory[idx] = balance;
localStorage.setItem("balanceHistory", JSON.stringify({ lastDay: idx, values: savedHistory }));

let portfolioChart;

function updateBalance(b) {
    BalanceSpan.children[0].textContent = `Balance: $${b.toLocaleString()}`;
    localStorage.setItem("balance", b);

    savedHistory[idx] = b;
    localStorage.setItem("balanceHistory", JSON.stringify({ lastDay: idx, values: savedHistory }));


    if (portfolioChart) {
        portfolioChart.data.datasets[0].data = Array.from({ length: 7 }, (_, i) => savedHistory[i] ?? null);
        portfolioChart.update();
    }
}

updateBalance(balance);

const boxP = document.querySelector(".box p");

function updateBalanceDisplay() {
    boxP.textContent = `$${balance.toLocaleString()}`;
}

updateBalanceDisplay();

const ctx = document.getElementById("portfolioChart");
const week = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"];
const weekData = Array.from({ length: 7 }, (_, i) => savedHistory[i] ?? null);

portfolioChart = new Chart(ctx, {
    type: "line",
    data: {
        labels: week,
        datasets: [{
            label: "Balance ($)",
            data: weekData,
            borderColor: "#FFFFFF",
            backgroundColor: "#eee",
            tension: 0.3,
            pointRadius: 3,
            pointHoverRadius: 5
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                grid: { color: "#333" },
                offset: true,
                ticks: { color: "#f4e8e8" }
            },
            y: {
                grid: { color: "#333" },
                offset: true,
                min: 0,
                max: 200000,
                ticks: {
                    stepSize: 25000,
                    color: "#f4e8e8"
                }
            }
        }
    }
});

if (localStorage.getItem("shares") === null) {
    localStorage.setItem("shares", JSON.stringify([]));
}


function renderShares() {
    if (!ulShares) return;
    ulShares.innerHTML = "";
    if (shares.length === 0) {
        ulShares.innerHTML = `<li class="empty">No shares purchased yet.</li>`;
    } else {
        ulShares.innerHTML = `
        <li>
            <span>${shares.length}</span>
            <span>Company</span>
            <span>Share</span>
            <span>Price</span>
        </li>
        `;
        for (let i = 0; i < shares.length; ++i) {
            if (!shares[i].name || shares[i].share === undefined) continue;
            const displayName = typeof shares[i].name === "object" ? shares[i].name.name : shares[i].name;
            let li = document.createElement("li");
            li.innerHTML = `
            <span>${i + 1}</span>
            <span>${displayName}</span>
            <span>${shares[i].share.toLocaleString()}</span>
            <span>$${Number(shares[i].price || 0).toFixed(2)}</span>
            <input class="qinput" type="number" value=0 min=1 max=${Number(shares[i].share.toLocaleString())}>
            <button type="button" class="sell">Sell</button>
            `;
            li.querySelector("button").addEventListener("click", () => {
                sellShare(shares[i].name, Number(li.querySelector(".qinput").value) || 1);
            });
            ulShares.appendChild(li);
        }
    }
    animateScroll();
}
renderShares();

async function sellShare(stock, amount = 1) {
    const symbol = typeof stock === "object" ? stock.symbol : stock;
    const exist = shares.find((i) => (typeof i.name === "object" ? i.name.symbol : i.name) === symbol);
    if (!exist) return;

    const prices = await getCachedPrices([symbol]);
    const currentPrice = prices[symbol] || exist.price || 0;

    const quantity = Math.min(amount, exist.share);
    exist.share -= quantity;
    balance += quantity * currentPrice;
    updateBalance(balance);
    updateBalanceDisplay();

    if (exist.share <= 0) {
        shares = shares.filter((i) => (typeof i.name === "object" ? i.name.symbol : i.name) !== symbol);
    }

    localStorage.setItem("shares", JSON.stringify(shares));
    renderShares();
}

function addShare(stock, amount, price) {
    const symbol = typeof stock === "object" ? stock.symbol : stock;
    const exist = shares.find((i) => (typeof i.name === "object" ? i.name.symbol : i.name) === symbol);
    if (exist) {
        exist.share += amount;
        if (price) exist.price = price;
    } else {
        shares.push({
            name: stock,
            share: amount,
            price: price || 0
        });
    }

    localStorage.setItem("shares", JSON.stringify(shares));
    renderShares();
}

const topPerformersCtx = document.getElementById("topPerformersChart");
const topOneLogo = document.querySelector(".dashboard .box.top .topone .logo");
const topOneName = document.querySelector(".dashboard .box.top .topone .name");
const topOneChange = document.querySelector(".dashboard .box.top .topone .change");
const topOnePrice = document.querySelector(".dashboard .box.top .topone .price");

const icons = document.querySelectorAll(".sectors ul");

async function getTopPerformers() {
    if (!topPerformersCtx) return;
    const cache = JSON.parse(localStorage.getItem("cache") || "null");
    let data;
    if (cache) {
        data = cache;
    } else {
        const res = await fetch(`https://financialmodelingprep.com/stable/biggest-gainers?apikey=${API_key}`);
        if (!res.ok) return;
        data = await res.json();
        localStorage.setItem("cache", JSON.stringify(data));
    }
    if (!Array.isArray(data) || data.length === 0) {
        return;
    }
    const top5 = data.slice(0, 5);

    if (topOneLogo) {
        topOneLogo.src = `https://financialmodelingprep.com/image-stock/${top5[0].symbol}.png`;
        topOneLogo.onerror = () => { topOneLogo.style.visibility = "hidden"; };
    }

    topOneName.textContent = top5[0].name.includes(",")
        ? top5[0].name.slice(0, top5[0].name.indexOf(","))
        : top5[0].name;
    const status = top5[0].change > 0 ? "up" : "down";
    topOneChange.textContent = `${status === "up" ? "+" : ""}${top5[0].change.toFixed(2)}%`;
    topOneChange.classList.add(status);
    topOnePrice.textContent = `$${top5[0].price}`;

    const ulForecast = forecast.querySelector("ul");
    if (ulForecast) {
        ulForecast.innerHTML = `
            <li>
                <span>#</span>
                <span>Company</span>
                <span>Price</span>
                <span>Change</span>
            </li>
        `;

        for (let i = 0; i < data.length; ++i) {
            const img = `https://financialmodelingprep.com/image-stock/${data[i].symbol}.png`;
            const liF = document.createElement("li");
            const cleanName = data[i].name.includes(",")
                ? data[i].name.slice(0, data[i].name.indexOf(","))
                : data[i].name;
            const sign = data[i].change >= 0 ? "+" : "";

            liF.innerHTML = `
                <span>${i + 1}</span>
                <span>
                    <img src="${img}" alt="${data[i].symbol}" class="logo" onerror="this.style.display='none'">
                    ${cleanName}
                </span>
                <span>$${Number(data[i].price).toFixed(2)}</span>
                <span class="${data[i].change >= 0 ? "up" : "down"}">${sign}${Number(data[i].change).toFixed(2)}%</span>
            `;
            ulForecast.appendChild(liF);
        }
    }

    new Chart(topPerformersCtx, {
        type: "line",
        data: {
            labels: top5.map((i) => (i.name.includes(",") ? i.name.slice(0, i.name.indexOf(",")) : i.symbol)),
            datasets: [{
                label: "Change",
                data: top5.map((i) => i.change),
                backgroundColor: "#eee",
                borderColor: "#FFFFFF",
                tension: 0.3,
                pointRadius: 3,
                pointHoverRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    grid: { color: "#333" },
                    offset: true,
                    ticks: { color: "#f4e8e8" }
                },
                y: {
                    grid: { color: "#333" },
                    offset: true,
                    ticks: { color: "#f4e8e8" }
                }
            }
        }
    });
}
getTopPerformers();

function showPopup(message, isError = false) {
    let popUp = document.getElementById("investPopup");
    if (!popUp) {
        popUp = document.createElement("div");
        popUp.id = "investPopup";
        Object.assign(popUp.style, {
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: "9999",
            padding: "22px 32px",
            minWidth: "280px",
            maxWidth: "90vw",
            textAlign: "center",
            borderRadius: "var(--border-radius)",
            background: "rgba(18, 18, 22, 0.92)",
            backdropFilter: "blur(12px)",
            color: "#ffffff",
            fontSize: "1rem",
            fontWeight: "500",
            boxShadow: "0 12px 40px rgba(0, 0, 0, 0.6)",
            cursor: "pointer"
        });
        popUp.addEventListener("click", () => {
            popUp.style.display = "none";
        });
        document.body.appendChild(popUp);
    }

    popUp.style.border = isError
        ? "1px solid rgba(255, 80, 80, 0.6)"
        : "1px solid rgba(255, 255, 255, 0.25)";
    popUp.textContent = message;
    popUp.style.display = "block";
    clearTimeout(popUp.timer);
    popUp.timer = setTimeout(() => {
        popUp.style.display = "none";
    }, 2500);
}


const sectorsContainer = document.querySelector(".sectors .container");
const sectorsHTML = sectorsContainer.innerHTML;

async function showSectorDetails(i) {
    const list = SECTORS[i];
    const prices = await getCachedPrices(list.map((c) => c.symbol));
    const cache = JSON.parse(localStorage.getItem("cache"));

    sectorsContainer.innerHTML = `
        <div class="box details">
            <button type="button" class="back">Back</button>
                <ul>
                ${list.map((c) => {
        const change = cache[c.symbol]?.change ?? FALLBACK_CHANGES[c.symbol] ?? 0;
        const sign = change >= 0 ? "+" : "";
        return `
                        <li>
                            <span>
                                <img src="https://financialmodelingprep.com/image-stock/${c.symbol}.png" alt="${c.symbol}" class="logo" onerror="this.style.display='none'">
                                ${c.name} (${c.symbol})
                            </span>
                            <span>$${(prices[c.symbol] || 0).toFixed(2)}</span>
                            <span class="${change >= 0 ? "up" : "down"}">${sign}${Number(change).toFixed(2)}%</span>
                            <input class="qinput" type="number" value="1" min="1">
                            <button type="button" data-sym="${c.symbol}">Buy</button>
                        </li>
                    `;
    }).join("")}
                </ul>
        </div>
    `;

    sectorsContainer.querySelector(".back").addEventListener("click", () => {
        sectorsContainer.innerHTML = sectorsHTML;
        initSectors();
    });

    sectorsContainer.querySelectorAll("button[data-sym]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const stock = list.find((c) => c.symbol === btn.dataset.sym);
            const qty = Math.floor(Number(btn.parentElement.querySelector(".qinput").value));
            const price = prices[stock.symbol] || 0;
            if (!qty || qty < 0) return showPopup("Enter a valid quantity!", true);
            if (!price || price * qty > balance) return showPopup("Insufficient balance!", true);

            balance -= price;
            updateBalance(balance);
            updateBalanceDisplay();
            addShare(stock, qty, price);
            showPopup(`Bought ${qty} ${stock.symbol} ($${price.toFixed(2)})`);
        });
    });
}

function initSectors() {
    document.querySelectorAll(".sectors .box").forEach((box, i) => {
        const btn = box.querySelector(".actions button:first-of-type");
        const detailsLink = box.querySelector(".actions .details-btn");
        const list = SECTORS[i];
        if (!btn || !list) return;

        btn.addEventListener("click", async () => {
            const prices = await getCachedPrices(list.map((c) => c.symbol));
            const total = list.reduce((sum, c) => sum + (prices[c.symbol] || 0) * 5, 0);
            if (!total || total > balance) {
                showPopup("Insufficient balance or API error", true);
                return;
            }

            showPopup(`Invested $${total.toLocaleString()} successfully!`);
            balance -= total;
            updateBalance(balance);
            updateBalanceDisplay();
            list.forEach((c) => addShare(c, 5, prices[c.symbol]));
        });

        if (detailsLink) {
            detailsLink.addEventListener("click", (e) => {
                e.preventDefault();
                showSectorDetails(i);
            });
        }
    });

    document.querySelectorAll(".sectors .company-list").forEach((icon) => {
        icon.innerHTML += icon.innerHTML;
        const tween = gsap.to(icon, {
            scrollLeft: () => icon.scrollWidth / 2,
            duration: 30,
            repeat: -1,
            ease: "none",
        });
        icon.addEventListener("mouseenter", () => tween.pause());
        icon.addEventListener("mouseleave", () => tween.play());
    });
    document.querySelectorAll(".actions button").forEach((btn) => {
        const split = SplitText.create(btn, { type: "words, chars" });
        btn.addEventListener("mouseenter", () =>
            gsap.fromTo(
                split.chars,
                { x: 25, autoAlpha: 0 },
                { x: 0, autoAlpha: 1, stagger: 0.04, duration: 0.6, ease: "power3.out", overwrite: "auto" }
            )
        );
    });
}

initSectors();