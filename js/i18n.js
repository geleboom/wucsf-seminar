export const translations = {
  en: {
    orgName: "Woldia University Christian Students Fellowship",
    defaultSeminar: "Seminar Registration",
    langBtn: "አማርኛ",
    adminBtn: "Admin",
    formTitle: "Register for Seminar",
    formSubtitle: "Please enter your full name and phone number to reserve your seat.",
    labelName: "Full Name",
    placeholderName: "e.g. Abebe Kebede",
    labelPhone: "Phone Number",
    placeholderPhone: "e.g. 0911223344",
    submitBtn: "Register Now",
    submitting: "Registering...",
    successMsg: "Registration successful! God bless you.",
    duplicateMsg: "This phone number is already registered.",
    errorMsg: "Something went wrong. Please try again.",
    adminTitle: "Admin Dashboard",
    totalRegistered: "Total Registered: ",
    exportBtn: "Export CSV",
    logoutBtn: "Exit Admin",
    developerCredit: "Developed by Geleta Birhanu (Eliyakem Member)",
    adminSeminarTitle: "Seminar Title Settings",
    saveSeminarBtn: "Save Name",
    seminarSavedMsg: "Seminar name updated!",
    adminAddTitle: "+ Manually Add Participant",
    adminAddBtn: "Add User",
    searchPlaceholder: "Search by name or phone...",
    thName: "Full Name",
    aboutBtn: "About",
    aboutTitle: "About WUCSF",
    aboutLead: "Woldia University Christian Students Fellowship — gathering students in faith, prayer, and the Word.",
    aboutBody: "This page is used solely for seminar registration to help students register easily and help organizers prepare for each seminar.",
    backToRegisterBtn: "Back to Registration",
    thPhone: "Phone Number",
    thSource: "Source",
    thAction: "Action",
    modalTitle: "Admin Login",
    modalDesc: "Enter admin passcode to view and manage registrations.",
    cancelBtn: "Cancel",
    loginBtn: "Login",
    wrongPasscode: "Incorrect passcode!",
    confirmDelete: "Delete this registration?"
  },
  am: {
    orgName: "የወልድያ ዩኒቨርሲቲ ክርስቲያን ተማሪዎች ህብረት",
    defaultSeminar: "የሴሚናር ምዝገባ",
    aboutBtn: "ስለ ህብረቱ",
    aboutTitle: "ስለ ወልድያ ዩኒቨርሲቲ ክርስቲያን ተማሪዎች ህብረት",
    aboutLead: "የወልድያ ዩኒቨርሲቲ ክርስቲያን ተማሪዎች ህብረት — ተማሪዎችን በእምነት፣ በጸሎት እና በቃሉ የሚያገናኝ ህብረት።",
    aboutBody: "ይህ ድረ-ገጽ ለሴሚናር ምዝገባ ብቻ የሚያገለግል ሲሆን ተማሪዎች በቀላሉ እንዲመዘገቡ እና አስተባባሪዎች ለሴሚናሩ በሚገባ እንዲዘጋጁ ይረዳል።",
    backToRegisterBtn: "ወደ ምዝገባ ተመለስ",
    langBtn: "English",
    adminBtn: "አስተዳዳሪ",
    formTitle: "ለሴሚናር ይመዝገቡ",
    formSubtitle: "ቦታዎን ለማስያዝ እባክዎ ሙሉ ስምዎን እና ስልክ ቁጥርዎን ያስገቡ።",
    labelName: "ሙሉ ስም",
    placeholderName: "ለምሳሌ፡ አበበ ከበደ",
    labelPhone: "ስልክ ቁጥር",
    placeholderPhone: "ለምሳሌ፡ 0911223344",
    submitBtn: "አሁን ይመዝገቡ",
    submitting: "በመመዝገብ ላይ...",
    successMsg: "ምዝገባዎ በተሳካ ሁኔታ ተጠናቋል! እግዚአብሔር ይባርክዎ።",
    duplicateMsg: "ይህ ስልክ ቁጥር ቀድሞ ተመዝግቧል።",
    errorMsg: "ስህተት ተፈጥሯል። እባክዎ እንደገና ይሞክሩ።",
    adminTitle: "የአስተዳዳሪ ገጽ",
    totalRegistered: "ጠቅላላ የተመዘገቡ፡ ",
    exportBtn: "CSV አውርድ",
    logoutBtn: "ውጣ",
    adminSeminarTitle: "የሴሚናር ርዕስ ማስተካከያ",
    saveSeminarBtn: "ርዕስ አስቀምጥ",
    seminarSavedMsg: "የሴሚናሩ ስም ተቀይሯል!",
    adminAddTitle: "+ ተሳታፊ በእጅ ይጨምሩ",
    adminAddBtn: "ተሳታፊ ጨምር",
    searchPlaceholder: "በስም ወይም በስልክ ቁጥር ይፈልጉ...",
    thName: "ሙሉ ስም",
    thPhone: "ስልክ ቁጥር",
    thSource: "ምንጭ",
    thAction: "ተግባር",
    modalTitle: "የአስተዳዳሪ መግቢያ",
    modalDesc: "የተመዝጋቢዎችን ዝርዝር ለማየት የይለፍ ቃል ያስገቡ።",
    cancelBtn: "ሰርዝ",
    loginBtn: "ግባ",
    developerCredit: "በገለታ ብርሃኑ (የኤልያቄም አባል) የተዘጋጀ",
    wrongPasscode: "የተሳሳተ የይለፍ ቃል!",
    confirmDelete: "ይህን ምዝገባ መሰረዝ ይፈልጋሉ?"
  }
};

export function applyTranslations(lang, totalCount, seminarNames) {
  const t = translations[lang];
  const activeSeminar =
    lang === "am"
      ? seminarNames?.am || t.defaultSeminar
      : seminarNames?.en || t.defaultSeminar;

  document.getElementById("org-name").textContent = t.orgName;
  document.getElementById("event-badge").textContent = activeSeminar;
  document.getElementById("lang-btn").textContent = t.langBtn;
  document.getElementById("admin-nav-btn").textContent = t.adminBtn;
  document.getElementById("form-title").textContent = activeSeminar;
  document.getElementById("form-subtitle").textContent = t.formSubtitle;
  document.getElementById("label-name").textContent = t.labelName;
  document.getElementById("full_name").placeholder = t.placeholderName;
  document.getElementById("label-phone").textContent = t.labelPhone;
  document.getElementById("phone_number").placeholder = t.placeholderPhone;
  document.getElementById("submit-btn").textContent = t.submitBtn;
document.getElementById("developer-credit").textContent = t.developerCredit;
  document.getElementById("admin-title").textContent = t.adminTitle;
  document.getElementById("total-count").textContent = t.totalRegistered + totalCount;
  document.getElementById("export-btn").textContent = t.exportBtn;
  document.getElementById("logout-btn").textContent = t.logoutBtn;
  document.getElementById("admin-seminar-title").textContent = t.adminSeminarTitle;
  document.getElementById("save-seminar-btn").textContent = t.saveSeminarBtn;
  document.getElementById("admin-add-title").textContent = t.adminAddTitle;
  document.getElementById("admin_full_name").placeholder = t.labelName;
  document.getElementById("admin_phone_number").placeholder = t.labelPhone;
  document.getElementById("admin-add-btn").textContent = t.adminAddBtn;
  document.getElementById("search-input").placeholder = t.searchPlaceholder;
  document.getElementById("th-name").textContent = t.thName;
  document.getElementById("th-phone").textContent = t.thPhone;
  document.getElementById("th-source").textContent = t.thSource;
  document.getElementById("th-action").textContent = t.thAction;
  document.getElementById("about-nav-btn").textContent = t.aboutBtn;
  document.getElementById("about-title").textContent = t.aboutTitle;
  document.getElementById("about-lead").textContent = t.aboutLead;
  document.getElementById("about-body").textContent = t.aboutBody;
  document.getElementById("back-to-register-btn").textContent = t.backToRegisterBtn;
  document.getElementById("modal-title").textContent = t.modalTitle;
  document.getElementById("modal-desc").textContent = t.modalDesc;
  document.getElementById("cancel-btn").textContent = t.cancelBtn;
  document.getElementById("login-btn").textContent = t.loginBtn;
}