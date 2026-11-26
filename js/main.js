import { CONFIG } from "./config.js";
import {
  fetchSeminarSettings,
  updateSeminarSettings,
  addRegistration,
  fetchRegistrations,
  removeRegistration
} from "./supabase.js";
import { translations, applyTranslations } from "./i18n.js";
import { showStatus, renderTable, downloadCSV } from "./ui.js";

let currentLang = "en";
let allRegistrations = [];
let seminarNames = {
  en: "Seminar Registration",
  am: "የሴሚናር ምዝገባ"
};

// Load active seminar name on startup
async function initApp() {
  const { data } = await fetchSeminarSettings();
  if (data) {
    seminarNames.en = data.seminar_name_en;
    seminarNames.am = data.seminar_name_am;
    document.getElementById("seminar_name_en").value = seminarNames.en;
    document.getElementById("seminar_name_am").value = seminarNames.am;
  }
  applyTranslations(currentLang, allRegistrations.length, seminarNames);
}

initApp();

// Language Toggle
document.getElementById("lang-btn").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "am" : "en";
  applyTranslations(currentLang, allRegistrations.length, seminarNames);
});

// Admin Save Seminar Name
document.getElementById("seminar-name-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const t = translations[currentLang];
  const nameEn = document.getElementById("seminar_name_en").value.trim();
  const nameAm = document.getElementById("seminar_name_am").value.trim();

  const { error } = await updateSeminarSettings(nameEn, nameAm);
  if (error) {
    alert(`${t.errorMsg} (${error.message})`);
  } else {
    seminarNames = { en: nameEn, am: nameAm };
    applyTranslations(currentLang, allRegistrations.length, seminarNames);
    alert(t.seminarSavedMsg);
  }
});

// Public Registration Form
document.getElementById("registration-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const t = translations[currentLang];
  const btn = document.getElementById("submit-btn");

  const fullName = document.getElementById("full_name").value.trim();
  const phoneNumber = document.getElementById("phone_number").value.trim();

  btn.disabled = true;
  btn.textContent = t.submitting;
  document.getElementById("status-msg").classList.add("hidden");

  const { error } = await addRegistration(fullName, phoneNumber, "self");

  btn.disabled = false;
  btn.textContent = t.submitBtn;

  if (error) {
    const msg = error.code === "23505" ? t.duplicateMsg : `${t.errorMsg} (${error.message})`;
    showStatus(msg, false);
  } else {
    showStatus(t.successMsg, true);
    document.getElementById("registration-form").reset();
  }
});

// Admin Modal Controls
document.getElementById("admin-nav-btn").addEventListener("click", () => {
  document.getElementById("admin-modal").classList.remove("hidden");
  document.getElementById("admin-passcode").focus();
});

document.getElementById("cancel-btn").addEventListener("click", closeAdminModal);

function closeAdminModal() {
  document.getElementById("admin-modal").classList.add("hidden");
  document.getElementById("admin-passcode").value = "";
}

document.getElementById("login-btn").addEventListener("click", () => {
  const input = document.getElementById("admin-passcode").value;
  if (input === CONFIG.ADMIN_PASSCODE) {
    closeAdminModal();
    document.getElementById("register-view").classList.add("hidden");
    document.getElementById("admin-view").classList.remove("hidden");
    refreshDashboard();
  } else {
    alert(translations[currentLang].wrongPasscode);
  }
});

document.getElementById("logout-btn").addEventListener("click", () => {
  document.getElementById("admin-view").classList.add("hidden");
  document.getElementById("register-view").classList.remove("hidden");
});

// Dashboard Data & Actions
async function refreshDashboard() {
  const { data, error } = await fetchRegistrations();
  if (!error && data) {
    allRegistrations = data;
    document.getElementById("total-count").textContent =
      translations[currentLang].totalRegistered + allRegistrations.length;
    renderTable(allRegistrations, handleDelete);
  }
}

async function handleDelete(id) {
  if (!confirm(translations[currentLang].confirmDelete)) return;
  await removeRegistration(id);
  refreshDashboard();
}

document.getElementById("admin-add-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const t = translations[currentLang];
  const fullName = document.getElementById("admin_full_name").value.trim();
  const phoneNumber = document.getElementById("admin_phone_number").value.trim();

  const { error } = await addRegistration(fullName, phoneNumber, "admin");
  if (error) {
    alert(error.code === "23505" ? t.duplicateMsg : `${t.errorMsg} (${error.message})`);
  } else {
    document.getElementById("admin-add-form").reset();
    refreshDashboard();
  }
});

document.getElementById("search-input").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  const filtered = allRegistrations.filter(
    (r) => r.full_name.toLowerCase().includes(q) || r.phone_number.toLowerCase().includes(q)
  );
  renderTable(filtered, handleDelete);
});

document.getElementById("export-btn").addEventListener("click", () => {
  downloadCSV(allRegistrations);
});
function showView(viewId) {
  ["register-view", "about-view", "admin-view"].forEach((id) => {
    document.getElementById(id).classList.toggle("hidden", id !== viewId);
  });
}

document.getElementById("about-nav-btn").addEventListener("click", () => {
  showView("about-view");
});

document.getElementById("back-to-register-btn").addEventListener("click", () => {
  showView("register-view");
});