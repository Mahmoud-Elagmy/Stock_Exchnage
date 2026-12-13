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
    // Read the tab from the URL hash (e.g., #sec), or fall back to "dash"
    const currentTab = window.location.hash.replace("#", "") || "dash";
    const activeBtn = [...navList].find((li) => li.className.includes(currentTab));

    if (activeBtn) {
        activeBtn.click();
    }
});

if (localStorage.getItem("balance") === null) {
    localStorage.setItem("balance", 100000);
}

let balance = Number(localStorage.getItem("balance"));


let history;
try {
    history = JSON.parse(localStorage.getItem("balanceHistory"));
} catch {
    history = null;
}

if (!Array.isArray(history)) {
    history = [balance];
    localStorage.setItem("balanceHistory", JSON.stringify(history));
}

function updateBalance(b) {
    BalanceSpan.children[0].textContent = `Balance: $${b.toLocaleString()}`;
    localStorage.setItem("balance", b);
    if (history[history.length - 1] !== b) {
        history.push(b);
        if (history.length > 7) history.shift();
        localStorage.setItem("balanceHistory", JSON.stringify(history));
    }
    localStorage.setItem("balanceHistory", JSON.stringify(history));
}

updateBalance(balance);


const boxP = document.querySelector(".box p");

function updateBalanceDisplay() {
    boxP.textContent = `$${balance.toLocaleString()}`;
}

updateBalanceDisplay();


const ctx = document.getElementById("portfolioChart");
const currDate = new Date();
const week = [];
const weekData = Array(7).fill(null);



for (let i = 0; i < 7; ++i) {
    week.push(i + currDate.getDate());
    if (i < history.length) {
        weekData[i] = history[i];
    }
}

const portfolioChart = new Chart(ctx, { // 3. Save in a variable so you can update it
    // 1. Chart type
    type: "line",

    // 2. X-axis labels & Y-axis numbers
    data: {
        labels: [...week],
        datasets: [{
            label: "Balance ($)",
            data: weekData,
            borderColor: "#FFFFFF",
            backgroundColor: "#eee",
            tension: 0.3, // slight curve on the line 
            pointRadius: 3,
            pointHoverRadius: 5
        }]
    },

    // 3. Sizing & dark-theme text color
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                grid: {
                    color: "#333"
                },
                offset: true,
                ticks: { color: "#f4e8e8" }
            },
            y: {
                grid: {
                    color: "#333"
                },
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

let shares = JSON.parse(localStorage.getItem("shares")) || [];
let ulShares = document.querySelector(".dashboard .box.shares ul");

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
            let li = document.createElement("li");
            li.innerHTML = `
            <span>${i + 1}</span>
            <span>${shares[i].name.name}</span>
            <span>$${shares[i].share.toLocaleString()}</span>
            <span>$${Number(shares[i].price || 0).toFixed(2)}</span>
            <button type="button" class="sell">Sell</button>
            `;
            li.querySelector("button").addEventListener("click", () => {
                sellShare(shares[i].name, 1);
            });
            ulShares.appendChild(li);
        }
    }
}
renderShares();

async function sellShare(stockName, amount = 1) {
    const exist = shares.find((i) => i.name === stockName);
    if (!exist) return;

    const res = await fetch(`https://api.twelvedata.com/price?symbol=${stockName}&apikey=${Twelve_key}`);
    const data = await res.json();
    const currentPrice = parseFloat(data.price) || exist.price || 0;


    const quantity = Math.min(amount, exist.share);
    exist.share -= quantity;
    balance += quantity * currentPrice;
    updateBalance(balance);
    updateBalanceDisplay();

    if (exist.share <= 0) {
        shares = shares.filter((i) => i.name !== stockName);
    }

    localStorage.setItem("shares", JSON.stringify(shares));
    renderShares();
}


function addShare(stockName, amount, price) {
    const exist = shares.find((i) => i.name === stockName);
    if (exist) {
        exist.share += amount;
        if (price) exist.price = price;
    } else {
        shares.push({
            name: stockName,
            share: amount,
            price: price || 0
        });
    }

    localStorage.setItem("shares", JSON.stringify(shares));
    renderShares();
}


const API_key = "PCqNl2Atwi8DCH5eFXePhqpicjlfliSZ";
const GAINERS_CACHE_KEY = "fmpTopGainers";
const Twelve_key = "4e464cd9a4ef46338b7801bd6d66d881";
const CACHE_TTL = 15 * 60 * 1000; // 15 minutes cache

const topPerformersChart = document.querySelector(".dashboard .box.top .chart-wrapper");
const topPerformersCtx = document.getElementById("topPerformersChart");
const topOneLogo = document.querySelector(".dashboard .box.top .topone .logo");
const topOneName = document.querySelector(".dashboard .box.top .topone .name");
const topOneChange = document.querySelector(".dashboard .box.top .topone .change");
const topOnePrice = document.querySelector(".dashboard .box.top .topone .price");

const icons = document.querySelectorAll(".sectors ul");

async function getTopPerformers() {
    if (!topPerformersCtx) return;
    const res = await fetch(`https://financialmodelingprep.com/stable/biggest-gainers?apikey=${API_key}`);
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) {
        return;
    }
    const top5 = data.slice(0, 5);

    const logoUrl = `https://financialmodelingprep.com/image-stock/${top5[0].symbol}.png`;
    topOneLogo.src = logoUrl;
    topOneName.textContent = top5[0].name.slice(0, top5[0].name.indexOf(","));
    const status = top5[0].change > 0 ? "up" : "down";
    topOneChange.textContent = status === "up" ? "+" : "-";
    topOneChange.textContent += top5[0].change.toFixed(2);
    topOneChange.textContent += "%";
    topOneChange.classList.add(status === "up" ? "up" : "down");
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
                <img src="${img}" alt="Logo" class="logo"> 
                <span>${cleanName}</span>
                <span>$${Number(data[i].price).toFixed(2)}</span>
                <span class="${data[i].change >= 0 ? "up" : "down"}">${sign}${Number(data[i].change).toFixed(2)}%</span>
            `;
            ulForecast.appendChild(liF);
        }
    }

    new Chart(topPerformersCtx, {
        type: "line",
        data: {
            labels: top5.map((i) => i.name.slice(0, i.name.indexOf(","))),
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
                    grid: {
                        color: "#333"
                    },
                    offset: true,
                    ticks: { color: "#f4e8e8" }
                },
                y: {
                    grid: {
                        color: "#333"
                    },
                    offset: true,
                    ticks: { color: "#f4e8e8" }
                }
            }
        }
    });
}

getTopPerformers();



document.querySelectorAll(".sectors .box").forEach((box, i) => {
    const btn = box.querySelector(".actions button");
    const list = SECTORS[i];
    if (!btn || !list) return;

    btn.addEventListener("click", async () => {
        const symbols = list.map((c) => c.symbol).join(",");
        const res = await fetch(`https://api.twelvedata.com/price?symbol=${symbols}&apikey=${Twelve_key}`);
        const prices = await res.json();

        const total = list.reduce((sum, c) => sum + parseFloat(prices[c.symbol]?.price || 0) * 5, 0);
        if (!total || total > balance) return alert("Insufficient balance or API error");

        balance -= total;
        updateBalance(balance);
        updateBalanceDisplay();
        list.forEach((c) => addShare(c, 5, parseFloat(prices[c.symbol].price)));
    });
});

gsap.registerPlugin(ScrollTrigger);
icons.forEach((icon) => {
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

gsap.registerPlugin(SplitText);
const investBtn = document.querySelectorAll(".actions button");
investBtn.forEach((btn) => {
    const split = SplitText.create(btn, {
        type: "words, chars"
    });
    btn.addEventListener("mouseenter", () =>
        gsap.fromTo(
            split.chars,
            { x: 25, autoAlpha: 0 },
            {
                x: 0,
                autoAlpha: 1,
                stagger: 0.04,     // Delay between each character
                duration: 0.6,
                ease: "power3.out",
                overwrite: "auto"
            }
        )
    );
});