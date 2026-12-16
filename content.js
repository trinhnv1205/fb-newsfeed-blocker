// FB News Feed Blocker — content script
// Cơ chế: tìm heading "Feed posts" (screen-reader-only) trong cột giữa của
// trang chủ, ẩn container chứa nó (container cha cấp 2). Không dựa vào
// class hashed của Facebook nên sống sót qua các lần FB đổi giao diện.
// Fallback: ẩn từng [role="article"] khi chưa thấy heading.
"use strict";

const DEFAULT_SETTINGS = {
  enabled: true,
  hideStories: true,
  hideSponsored: false,
  showNotice: true,
};

const FALLBACK_QUOTES = [
  "Your feed is empty. Back to more important work!",
  "Nothing new needs your attention here. Keep going!",
  "News Feed blocked. This time is worth more than a few posts.",
  "Quiet is golden. The feed is resting — stay focused.",
];

// Dịch theo locale trình duyệt qua chrome.i18n; thiếu bản dịch thì dùng fallback tiếng Anh
function t(key, fallback) {
  return chrome.i18n.getMessage(key) || fallback;
}

function localizedQuotes() {
  return [1, 2, 3, 4].map((i) => t("quote" + i, FALLBACK_QUOTES[i - 1]));
}

const FEED_HEADING_RE = /feed posts|bài viết trên bảng tin|bài viết trong bảng tin/i;
const STORIES_HEADING_RE = /^stories$/i;
const SPONSORED_HEADING_RE = /^(sponsored|quảng cáo)$/i;

let settings = { ...DEFAULT_SETTINGS };
let settingsLoaded = false;
let tempShow = false; // true sau khi bấm "Hiện bảng tin" — reset khi reload trang

function isHomePage() {
  return location.pathname === "/" || location.pathname === "/home.php";
}

function cleanText(t) {
  // FB gắn ký tự ẩn U+200B vào cuối heading (vd "Sponsored​") — phải bỏ trước khi so khớp
  return (t || "").replace(/[\u200b-\u200d\ufeff]/g, "").trim();
}

function findHeading(re) {
  return [...document.querySelectorAll("h1, h2, h3")].find((h) =>
    re.test(cleanText(h.innerText))
  );
}

function feedContainer() {
  const h = findHeading(FEED_HEADING_RE);
  if (!h) return null;
  const box = h.parentElement && h.parentElement.parentElement;
  const main = document.querySelector('[role="main"]');
  if (box && main && box !== main && main.contains(box)) return box;
  return null;
}

function storiesContainer() {
  const h = findHeading(STORIES_HEADING_RE);
  if (!h) return null;
  let el = h;
  let found = null;
  for (let i = 0; i < 4; i++) {
    el = el.parentElement;
    if (!el) break;
    if (
      el.innerText &&
      el.innerText.includes("Create story") &&
      el.querySelectorAll('[role="article"]').length === 0
    ) {
      found = el;
    }
  }
  // Chỉ chấp nhận nếu nằm trong cột giữa, không phải cả trang
  const main = document.querySelector('[role="main"]');
  if (found && main && main.contains(found) && found !== main) return found;
  return null;
}

function sponsoredContainer() {
  const rail = document.querySelector('[role="complementary"]');
  if (!rail) return null;
  const h = [...rail.querySelectorAll("h2, h3")].find((x) =>
    SPONSORED_HEADING_RE.test(cleanText(x.innerText))
  );
  if (!h) return null;
  // Climb lên block con trực tiếp của rail chứa heading — đó là cả khối ads,
  // các block khác trong rail (liên hệ, gợi ý...) không bị đụng tới
  let el = h;
  while (el.parentElement && el.parentElement !== rail) el = el.parentElement;
  if (el && el !== rail && rail.contains(el)) return el;
  return null;
}

function hide(el) {
  if (!el) return;
  el.classList.add("fbfeed-hidden");
  el.dataset.fbBlocked = "1";
}

function unhideAll() {
  document
    .querySelectorAll('[data-fb-blocked="1"]')
    .forEach((el) => {
      el.classList.remove("fbfeed-hidden");
      delete el.dataset.fbBlocked;
    });
  document.getElementById("fb-feed-blocker-notice")?.remove();
}

function detectDarkTheme() {
  const bg = getComputedStyle(document.body).backgroundColor;
  const m = bg.match(/\d+/g);
  if (!m || m.length < 3) return false;
  const [r, g, b] = m.map(Number);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
}

function ensureNotice(anchorEl) {
  if (!settings.showNotice || !anchorEl || !anchorEl.parentElement) return;
  let notice = document.getElementById("fb-feed-blocker-notice");
  if (!notice) {
    notice = document.createElement("div");
    notice.id = "fb-feed-blocker-notice";
    const quotes = localizedQuotes();
    const daySeed = Math.floor(Date.now() / 86400000) % quotes.length;
    const icon = document.createElement("div");
    icon.className = "fb-blocker-icon";
    icon.textContent = "🌿";
    const heading = document.createElement("h2");
    heading.textContent = t("noticeTitle", "News Feed blocked");
    const quote = document.createElement("p");
    quote.className = "fb-blocker-quote";
    quote.textContent = quotes[daySeed];
    const button = document.createElement("button");
    button.type = "button";
    button.id = "fb-blocker-show-once";
    button.textContent = t("showOnce", "Show feed this time");
    button.addEventListener("click", () => {
      tempShow = true;
      apply();
    });
    notice.append(icon, heading, quote, button);
    anchorEl.parentElement.insertBefore(notice, anchorEl);
  }
  notice.dataset.theme = detectDarkTheme() ? "dark" : "light";
}

function apply() {
  if (!settingsLoaded) return;
  if (!settings.enabled || tempShow || !isHomePage()) {
    unhideAll();
    return;
  }

  const feedBox = feedContainer();
  if (feedBox) {
    hide(feedBox);
    ensureNotice(feedBox);
  } else {
    // Fallback khi FB chưa render heading: ẩn từng bài post trong main
    document
      .querySelectorAll('[role="main"] [role="article"]')
      .forEach((a) => hide(a));
    const first = document.querySelector(
      '[data-fb-blocked="1"]'
    );
    if (first) ensureNotice(first);
  }

  if (settings.hideStories) hide(storiesContainer());
  if (settings.hideSponsored) hide(sponsoredContainer());
}

// --- Khởi tạo ---
chrome.storage.local.get(["settings"], (res) => {
  settings = { ...DEFAULT_SETTINGS, ...(res && res.settings) };
  settingsLoaded = true;
  apply();
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local" || !changes.settings) return;
  settings = { ...DEFAULT_SETTINGS, ...changes.settings.newValue };
  tempShow = false;
  apply();
});

// FB là SPA + virtualized list: DOM thay liên tục khi scroll/render lại node
let debounceTimer = null;
const observer = new MutationObserver(() => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(apply, 200);
});
observer.observe(document.documentElement, { childList: true, subtree: true });

window.addEventListener("popstate", () => setTimeout(apply, 300));
document.addEventListener("DOMContentLoaded", apply);
apply();
