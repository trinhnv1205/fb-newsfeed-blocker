"use strict";

const DEFAULT_SETTINGS = {
  enabled: true,
  hideStories: true,
  hideSponsored: false,
  showNotice: true,
};

const FIELDS = ["enabled", "hideStories", "hideSponsored", "showNotice"];
const statusEl = document.getElementById("status");
let saveTimer = null;

document.documentElement.lang = chrome.i18n.getUILanguage();
document.documentElement.dir = chrome.i18n.getMessage("@@bidi_dir") || "ltr";

// Dịch mọi text có data-i18n theo locale của trình duyệt; thiếu key thì giữ text fallback trong HTML
document.querySelectorAll("[data-i18n]").forEach((el) => {
  const msg = chrome.i18n.getMessage(el.dataset.i18n);
  if (msg) el.textContent = msg;
});

function refreshSubOptions() {
  const on = document.getElementById("enabled").checked;
  for (const id of ["hideStories", "hideSponsored", "showNotice"]) {
    document.getElementById("row-" + id).classList.toggle("disabled", !on);
    document.getElementById(id).disabled = !on;
  }
}

function readForm() {
  const s = {};
  for (const id of FIELDS) s[id] = document.getElementById(id).checked;
  return s;
}

function save() {
  chrome.storage.local.set({ settings: readForm() }, () => {
    statusEl.textContent = chrome.i18n.getMessage("saved") || "Saved ✓";
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => (statusEl.textContent = ""), 1500);
  });
}

chrome.storage.local.get(["settings"], (res) => {
  const s = { ...DEFAULT_SETTINGS, ...(res && res.settings) };
  for (const id of FIELDS) document.getElementById(id).checked = !!s[id];
  refreshSubOptions();
});

for (const id of FIELDS) {
  document.getElementById(id).addEventListener("change", () => {
    refreshSubOptions();
    save();
  });
}
