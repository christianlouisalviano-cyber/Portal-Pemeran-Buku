const STORAGE_KEYS = { registrations: "ruangBacaRegistrations", session: "ruangBacaSession" };
const DEMO_ACCOUNT = { email: "peserta@ruangbaca.id", password: "baca2026", name: "Peserta Demo" };

const $ = (selector) => document.querySelector(selector);
const readStorage = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};
const saveStorage = (key, value) => localStorage.setItem(key, JSON.stringify(value));

function getRegistrations() { return readStorage(STORAGE_KEYS.registrations, []); }
function renderRegistrations() {
  const tbody = $("#registrationTable");
  const rows = getRegistrations();
  if (!rows.length) {
    tbody.innerHTML = '<tr><td colspan="4" class="table-empty">Belum ada pendaftaran di perangkat ini.</td></tr>';
    return;
  }
  tbody.innerHTML = rows.map((item) => `
    <tr><td>${escapeHTML(item.name)}</td><td>${escapeHTML(item.category)}</td>
    <td>${escapeHTML(item.session)}</td><td><span class="status-pill">Terkonfirmasi</span></td></tr>`).join("");
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]);
}
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

// Filter kategori koleksi buku (variasi khusus NIM 250040147).
$("#categoryFilters").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip === button));
  const category = button.dataset.category;
  let visible = 0;
  document.querySelectorAll(".book-card").forEach((card) => {
    const match = category === "Semua" || card.dataset.category === category;
    card.hidden = !match;
    if (match) visible++;
  });
  $("#emptyBooks").hidden = visible !== 0;
});

$("#registrationForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const feedback = $("#formFeedback");
  feedback.classList.remove("error");
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const phone = String(data.get("phone")).replace(/[+ ]/g, "");
  if (!/^\d{10,15}$/.test(phone)) {
    feedback.textContent = "Nomor WhatsApp harus berisi 10–15 digit angka.";
    feedback.classList.add("error");
    return;
  }
  const registration = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    name: String(data.get("fullName")).trim(),
    email: String(data.get("email")).trim().toLowerCase(),
    phone,
    category: String(data.get("bookCategory")),
    session: String(data.get("discussionSession")),
    createdAt: new Date().toISOString()
  };
  if (registration.name.length < 3) {
    feedback.textContent = "Nama lengkap minimal 3 karakter.";
    feedback.classList.add("error");
    return;
  }
  const registrations = getRegistrations();
  registrations.push(registration);
  saveStorage(STORAGE_KEYS.registrations, registrations);
  form.reset();
  feedback.textContent = "Pendaftaran berhasil disimpan pada browser ini. Terima kasih!";
  renderRegistrations();
  showToast("Pendaftaran berhasil!");
});

// Simulasi login asynchronous: tidak terhubung ke server dan bukan autentikasi produksi.
function delay(ms) { return new Promise((resolve) => window.setTimeout(resolve, ms)); }
async function authenticate(email, password) {
  await delay(650);
  if (email.toLowerCase() !== DEMO_ACCOUNT.email || password !== DEMO_ACCOUNT.password) {
    throw new Error("Email atau password demo tidak sesuai.");
  }
  return { token: `DEMO-${Date.now()}`, email: DEMO_ACCOUNT.email, name: DEMO_ACCOUNT.name };
}
function openLogin() { $("#loginDialog").showModal(); }
$("#openLogin").addEventListener("click", openLogin);
$("#loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const feedback = $("#loginFeedback");
  const button = event.currentTarget.querySelector("button[type=submit]");
  feedback.classList.remove("error");
  button.disabled = true;
  button.textContent = "Memeriksa...";
  try {
    const session = await authenticate($("#loginEmail").value.trim(), $("#loginPassword").value);
    saveStorage(STORAGE_KEYS.session, session);
    $("#loginDialog").close();
    event.currentTarget.reset();
    renderDashboard();
    showToast("Login demo berhasil.");
    $("#dashboard").scrollIntoView({ behavior: "smooth" });
  } catch (error) {
    feedback.textContent = error.message;
    feedback.classList.add("error");
  } finally {
    button.disabled = false;
    button.textContent = "Login peserta ↗";
  }
});
function renderDashboard() {
  const session = readStorage(STORAGE_KEYS.session, null);
  const dashboard = $("#dashboard");
  if (!session || !session.token) { dashboard.hidden = true; return; }
  const ownRegistration = getRegistrations().find((item) => item.email.toLowerCase() === session.email.toLowerCase());
  $("#dashboardName").textContent = ownRegistration?.name || session.name;
  $("#dashboardEmail").textContent = session.email;
  $("#dashboardStatus").textContent = ownRegistration ? "Terkonfirmasi" : "Belum mendaftar";
  $("#dashboardCategory").textContent = ownRegistration?.category || "Belum dipilih";
  $("#dashboardSession").textContent = ownRegistration?.session || "Belum ada sesi diskusi";
  dashboard.hidden = false;
}
$("#logoutButton").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEYS.session);
  renderDashboard();
  showToast("Kamu telah logout.");
  $("#beranda").scrollIntoView({ behavior: "smooth" });
});

$("#menuToggle").addEventListener("click", () => {
  const nav = $("#mainNav");
  const isOpen = nav.classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(isOpen));
});
$("#mainNav").addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    $("#mainNav").classList.remove("open");
    $("#menuToggle").setAttribute("aria-expanded", "false");
  }
});

renderRegistrations();
renderDashboard();
