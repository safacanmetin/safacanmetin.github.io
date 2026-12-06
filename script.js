const quotes = [
    "Durmak ölüm, taklit uşaklıktır, çalışmak ve yetişmek ise hayat ve hürriyettir.",
    "Akılsız başın cezasını ayaklar çeker.",
    "Be the change that you wish to see in the world. — Mahatma Gandhi",
    "The more you learn, the higher you'll see, the quicker you grow, the stronger you'll be. — Robin Sharma",
    "Wealth is the slave of a wise man, the master of a fool.",
    "There are no shortcuts to any place worth going.",
    "If you have no critics you’ll likely have no success.",
    "If you want to shine like the sun, first burn like the sun.",
    "If it is important to you, you will find a way. If not, you’ll find an excuse."
];

let lastQuoteIndex = -1;

function newQuote() {
    let index;
    do {
        index = Math.floor(Math.random() * quotes.length);
    } while (index === lastQuoteIndex && quotes.length > 1);

    lastQuoteIndex = index;
    const el = document.getElementById("quote-text");
    if (el) {
        el.textContent = quotes[index];
    }
}

function toggleDropdown(dropdownId, triggerBtn) {
    const panel = document.getElementById(dropdownId);
    if (!panel) return;

    const isOpen = panel.classList.toggle("is-open");
    if (triggerBtn) {
        triggerBtn.setAttribute("aria-expanded", String(isOpen));
    }
}

function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    newQuote();
    setInterval(newQuote, 6000);
    initThemeToggle();
});
