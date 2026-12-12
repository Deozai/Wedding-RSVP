/* ============================================================
   1. EDIT THIS SECTION
   ============================================================ */
const CONFIG = {
  coupleNames: "Chelsea Ann & Gabriel",
  weddingDate: "2027-06-12T16:00:00",          // local time of the ceremony
  venue: "The Garden Estate · Tagaytay, Philippines",
  ceremony: "4:00 PM · Garden Terrace",
  reception: "6:00 PM · Grand Ballroom",
  dressCode: "Semi-formal · Soft pastels",
  rsvpDeadline: "2027-05-01",
  footer: "With love, Chelsea Ann & Gabriel · #ChelseaAndGabriel2027",

  /* Link the website to your Google Form.
     See the setup steps in the README comment at the bottom of this file. */
  googleForm: {
    // The normal link people open (ends in /viewform)
    viewUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeXlmFeT9Ble2u0KjQYK9pPDdOAw3AuVrUmoerWRK78hULJwg/viewform",
    // Same link but ending in /formResponse (this is where answers are sent)
    actionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeXlmFeT9Ble2u0KjQYK9pPDdOAw3AuVrUmoerWRK78hULJwg/formResponse",
    // Your form's question IDs (entry.XXXXXXXXX)
    entries: {
      name:       "entry.664267853",
      email:      "entry.277276445",
      attending:  "entry.1246196539",
      companions: "entry.2128131309",
      message:    "entry.393829760"
    }
  },

  /* What the QR code points to.
     "" = this website's own address (works once you've hosted it).
     Or put a full URL, e.g. your Google Form's viewUrl. */
  qrTarget: "",

  /* PHOTOS: put your pictures in an "images" folder next to index.html
     and use the same file names (or change the names here). */
  images: {
    couple:    "images/couple.jpg",     // round photo at the top
    venue:     "images/venue.jpg",      // wide photo of the venue
    ceremony:  "images/ceremony.jpg",   // where you say "I do"
    reception: "images/reception.jpg",  // where the party happens
    gallery: [
      "images/gallery1.jpg",
      "images/gallery2.jpg",
      "images/gallery3.jpg",
      "images/gallery4.jpg",
      "images/gallery5.jpg",
      "images/gallery6.jpg"
    ]
  },
  venueName: "The Garden Estate",
  ceremonyCaption: "Garden Terrace",
  receptionCaption: "Grand Ballroom",
  // Paste a Google Maps share link, or leave as is to search by venue name
  mapUrl: "",

  /* GUEST LIST SPREADSHEET: paste the link of your Google Sheet here.
     Column A = Guest Name, one guest per row; the header row is skipped.
     Any other columns (such as Note) are ignored by the website.
     The sheet must be shared as "Anyone with the link can view".
     Leave as "" to use only the backup list below. */
  guestSheetUrl: "https://docs.google.com/spreadsheets/d/13Lg1jAlp3Qa5DFuI6AajTXthgZtjE_BSSJF1C0Sz-p4/edit?usp=sharing",

  /* BACKUP GUEST LIST: used only if the spreadsheet cannot be read.
     Every guest may bring one companion (entered on the RSVP form).
     Spelling is forgiving: capitals, accents, extra spaces and name order are ignored. */
  guestList: [
    { names: ["Maria Santos", "Juan Santos"] },
    { names: ["Anna Reyes"] },
    { names: ["Marianne Diate"] },
    { names: ["Mark Dela Cruz", "Liza Dela Cruz"] }
  ]
};

/* ============================================================
   2. PAGE SETUP
   ============================================================ */
const $ = (id) => document.getElementById(id);
// Stays in demo mode (nothing sent to Google) until real entry IDs replace the
// placeholder ones (entry.1111111111 etc.), so no answers are silently lost.
const formConfigured =
  !CONFIG.googleForm.actionUrl.includes("YOUR_FORM_ID") &&
  !Object.values(CONFIG.googleForm.entries).some((v) => /^entry\.(\d)\1+$/.test(v));

function fmtDate(d) {
  return d.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}

function fillText() {
  const wedding = new Date(CONFIG.weddingDate);
  document.title = `${CONFIG.coupleNames} · RSVP`;
  $("coupleNames").textContent = CONFIG.coupleNames;
  $("weddingDateText").textContent = fmtDate(wedding);
  $("venueText").textContent = CONFIG.venue;
  $("ceremonyTime").textContent = CONFIG.ceremony;
  $("receptionTime").textContent = CONFIG.reception;
  $("dressCode").textContent = CONFIG.dressCode;
  $("footerText").textContent = CONFIG.footer;
  const dl = new Date(CONFIG.rsvpDeadline + "T00:00:00");
  $("deadlineText").textContent = `Kindly reply by ${fmtDate(dl)}`;
}

/* Photos */
function placeholder(label) {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">` +
    `<rect width="800" height="600" fill="#f3e1e2"/>` +
    `<text x="400" y="290" font-family="sans-serif" font-size="30" fill="#5e0018" text-anchor="middle">Add your photo</text>` +
    `<text x="400" y="335" font-family="sans-serif" font-size="22" fill="#8a7b7b" text-anchor="middle">${label}</text>` +
    `</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function setImg(img, src) {
  img.onerror = () => { img.onerror = null; img.src = placeholder(src); };
  img.src = src;
}

function loadImages() {
  const im = CONFIG.images;
  setImg($("couplePhoto"), im.couple);
  setImg($("venuePhoto"), im.venue);
  setImg($("ceremonyPhoto"), im.ceremony);
  setImg($("receptionPhoto"), im.reception);

  $("venueName").textContent = CONFIG.venueName;
  $("ceremonyCaption").textContent = CONFIG.ceremonyCaption;
  $("receptionCaption").textContent = CONFIG.receptionCaption;
  $("mapLink").href = CONFIG.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CONFIG.venueName + " " + CONFIG.venue);

  const g = $("gallery");
  g.innerHTML = "";
  im.gallery.forEach((src, i) => {
    const fig = document.createElement("figure");
    const img = document.createElement("img");
    img.alt = "Photo " + (i + 1);
    img.loading = "lazy";
    setImg(img, src);
    fig.appendChild(img);
    g.appendChild(fig);
  });
}

/* Countdown */
function tick() {
  const diff = new Date(CONFIG.weddingDate) - new Date();
  const el = $("countdown");
  if (diff <= 0) { el.innerHTML = "<strong>Today's the day! 💍</strong>"; return; }
  const d = Math.floor(diff / 864e5);
  const h = Math.floor(diff / 36e5) % 24;
  const m = Math.floor(diff / 6e4) % 60;
  const s = Math.floor(diff / 1e3) % 60;
  el.innerHTML = [["Days", d], ["Hours", h], ["Minutes", m], ["Seconds", s]]
    .map(([label, v]) => `<div><strong>${v}</strong><span>${label}</span></div>`).join("");
}

/* ============================================================
   3. QR CODE
   ============================================================ */
function qrUrl() {
  if (CONFIG.qrTarget) return CONFIG.qrTarget;
  // Strip any hash so the QR opens the top of the page; jump to #rsvp
  // Leave out any personal ?guest= part so the QR code works for everyone
  return location.href.split("#")[0].split("?")[0] + "#rsvp";
}

function buildQR() {
  const url = qrUrl();
  const box = $("qrcode");
  box.innerHTML = "";
  $("qrLink").href = url;
  $("qrLink").textContent = url;

  if (window.QRCode) {
    new QRCode(box, { text: url, width: 220, height: 220, correctLevel: QRCode.CorrectLevel.H });
  } else {
    // Fallback if the library could not load (e.g. offline)
    const img = new Image();
    img.alt = "QR code";
    img.width = img.height = 220;
    img.src = "https://api.qrserver.com/v1/create-qr-code/?size=440x440&margin=0&data=" + encodeURIComponent(url);
    box.appendChild(img);
  }
}

$("downloadQr").addEventListener("click", () => {
  const canvas = $("qrcode").querySelector("canvas");
  const img = $("qrcode").querySelector("img");
  const src = canvas ? canvas.toDataURL("image/png") : img && img.src;
  if (!src) return;
  const a = document.createElement("a");
  a.href = src;
  a.download = "wedding-rsvp-qr.png";
  document.body.appendChild(a);
  a.click();
  a.remove();
});

/* ============================================================
   4. RSVP FORM → GOOGLE FORM
   ============================================================ */
const form = $("rsvpForm");

// Hide guests/meal if declining
form.addEventListener("change", (e) => {
  if (e.target.name === "attending") {
    $("attendingOnly").hidden = e.target.value.startsWith("Regretfully");
  }
});

function setError(field, msg) {
  const holder = form.querySelector(`[data-for="${field}"]`);
  if (holder) {
    holder.textContent = msg || "";
    holder.closest(".field").classList.toggle("invalid", !!msg);
  }
}

function validate(data) {
  let ok = true;
  setError("name", ""); setError("email", ""); setError("attending", "");
  if (!data.name.trim()) { setError("name", "Please enter your name."); ok = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) { setError("email", "Please enter a valid email."); ok = false; }
  if (!data.attending) { setError("attending", "Please choose an option."); ok = false; }
  return ok;
}

function setStatus(msg, type) {
  const s = $("status");
  s.textContent = msg;
  s.className = "status " + (type || "");
}

async function sendToGoogleForm(data) {
  const { actionUrl, entries } = CONFIG.googleForm;
  const body = new URLSearchParams();
  Object.keys(entries).forEach((k) => {
    if (data[k] !== undefined && data[k] !== "") body.append(entries[k], data[k]);
  });
  // no-cors: Google doesn't allow reading the reply, but the answer IS saved.
  await fetch(actionUrl, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString()
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const companions = fd.getAll("companion").map((n) => n.trim()).filter(Boolean);
  const data = {
    name: fd.get("name") || "",
    email: fd.get("email") || "",
    attending: fd.get("attending") || "",
    guests: String(1 + companions.length),
    companions: companions.join(", "),
    message: fd.get("message") || ""
  };
  if (!validate(data)) return;

  // If declining, don't send guest count or companion
  if (data.attending.startsWith("Regretfully")) { data.guests = ""; data.companions = ""; }

  const btn = $("submitBtn");
  btn.disabled = true;
  setStatus("Sending…");

  try {
    if (formConfigured) {
      await sendToGoogleForm(data);
    } else {
      // Demo mode: keep a local copy so you can test before connecting the form
      const saved = JSON.parse(localStorage.getItem("rsvp-demo") || "[]");
      saved.push({ ...data, at: new Date().toISOString() });
      localStorage.setItem("rsvp-demo", JSON.stringify(saved));
      console.warn("Google Form not configured yet. RSVP saved locally only.", data);
    }

    const going = !data.attending.startsWith("Regretfully");
    $("thanksMsg").textContent = going
      ? `Thank you, ${data.name.split(" ")[0]}! We can't wait to celebrate with you.`
      : `Thank you for letting us know, ${data.name.split(" ")[0]}. You'll be missed!`;
    form.hidden = true;
    $("thanks").hidden = false;
    $("thanks").scrollIntoView({ behavior: "smooth", block: "center" });
    setStatus("");
  } catch (err) {
    console.error(err);
    setStatus("Something went wrong. Please try again or use the Google Form link.", "err");
    btn.disabled = false;
  }
});

/* ============================================================
   5. GUEST GATE
   ============================================================ */
const SESSION_KEY = "wedding-guest";
let currentGuest = null;

function normalize(s) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}
// "Santos, Maria" and "maria santos" produce the same key
const nameKey = (s) => normalize(s).split(" ").sort().join(" ");

// Invited names. Starts as the backup list; replaced by the Excel file's names once loaded.
let GUEST_NAMES = CONFIG.guestList.flatMap((g) => g.names.map((n) => ({ name: n })));

// Turn any Google Sheets link into a link that returns the sheet as CSV
function sheetCsvUrl(link) {
  link = link.trim();
  if (/\/spreadsheets\/d\/e\//.test(link)) {            // "Publish to web" link
    link = link.replace(/\/pubhtml/, "/pub");
    return link.includes("output=") ? link.replace(/output=\w+/, "output=csv") : link + (link.includes("?") ? "&" : "?") + "output=csv";
  }
  const m = link.match(/\/spreadsheets\/d\/([\w-]+)/);  // normal share link
  if (!m) throw new Error("That doesn't look like a Google Sheets link");
  // "select A" asks Google for the Guest Name column only
  return `https://docs.google.com/spreadsheets/d/${m[1]}/gviz/tq?tqx=out:csv&tq=${encodeURIComponent("select A")}`;
}

// Minimal CSV reader (handles quoted cells); returns an array of rows
function parseCsv(csv) {
  const rows = [];
  let row = [], cell = "", inQ = false;
  for (let i = 0; i < csv.length; i++) {
    const c = csv[i];
    if (inQ) {
      if (c === '"' && csv[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') inQ = false;
      else cell += c;
    } else if (c === '"') inQ = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && csv[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

async function loadGuestList() {
  if (!CONFIG.guestSheetUrl) return;
  try {
    const res = await fetch(sheetCsvUrl(CONFIG.guestSheetUrl), { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    // Only column A (Guest Name) is used. Every other column is ignored.
    const guests = parseCsv(await res.text())
      .map((r) => ({ name: (r[0] || "").trim() }))
      .filter((g) => g.name && nameKey(g.name) !== nameKey("Guest Name"));
    if (!guests.length) throw new Error("No names found in the sheet");
    GUEST_NAMES = guests;
  } catch (err) {
    console.warn("Could not read the guest spreadsheet; using the backup guestList in script.js.", err);
  }
}

function findGuest(input) {
  const key = nameKey(input);
  if (!key) return null;
  for (const g of GUEST_NAMES) {
    if (nameKey(g.name) === key) return { name: g.name };
  }
  return null;
}

function unlock(guest, remember) {
  currentGuest = guest;
  if (remember) {
    try { sessionStorage.setItem(SESSION_KEY, guest.name); } catch (e) {}
  }
  $("gate").hidden = true;
  $("site").hidden = false;
  window.scrollTo(0, 0);

  // Lock the name field to the invited name
  const nameInput = $("name");
  nameInput.value = guest.name;
  nameInput.readOnly = true;

  // Start with an empty companion field for this guest
  $("companion").value = "";

  // Welcome line with sign-out
  const w = $("welcome");
  w.innerHTML = "";
  const first = guest.name.split(" ")[0];
  w.append(`Welcome, ${first}! You're welcome to bring one companion.`);
  const out = document.createElement("button");
  out.type = "button";
  out.className = "link-btn";
  out.textContent = "Not you?";
  out.addEventListener("click", () => {
    try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
    // Drop the ?guest= part so a personal link doesn't sign the same guest straight back in
    location.href = location.href.split("#")[0].split("?")[0];
  });
  w.appendChild(out);
  w.hidden = false;
}

async function initGate() {
  $("gateNames").textContent = CONFIG.coupleNames;

  // Wait for the Excel guest list before allowing entry
  const enterBtn = $("gateForm").querySelector("button");
  enterBtn.disabled = true;
  enterBtn.textContent = "Loading…";
  await loadGuestList();
  enterBtn.disabled = false;
  enterBtn.textContent = "Enter";

  $("gateForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const guest = findGuest($("gateName").value);
    if (guest) {
      $("gateMsg").textContent = "";
      unlock(guest, true);
    } else {
      $("gateMsg").textContent =
        "We couldn't find that name on the guest list. Please enter your full name as it appears on your invitation.";
    }
  });

  // Personal invitation link: yoursite.com/?guest=Maria%20Santos signs that guest in
  // automatically, as long as the name is in the spreadsheet.
  const linked = new URLSearchParams(location.search).get("guest");
  if (linked) {
    const guest = findGuest(linked);
    if (guest) { unlock(guest, true); return; }
    $("gateName").value = linked;
    $("gateMsg").textContent =
      "We couldn't find that name on the guest list. Please enter your full name as it appears on your invitation.";
  }

  // Stay signed in on refresh (until the tab is closed)
  try {
    const saved = sessionStorage.getItem(SESSION_KEY);
    const guest = saved && findGuest(saved);
    if (guest) unlock(guest, false);
  } catch (e) {}
}

/* ============================================================
   6. INIT
   ============================================================ */
fillText();
loadImages();
tick();
setInterval(tick, 1000);
window.addEventListener("load", buildQR);
initGate();

/* ============================================================
   HOW TO CONNECT YOUR GOOGLE FORM
   ------------------------------------------------------------
   1. Go to forms.google.com and create a form with 5 SHORT-ANSWER
      or PARAGRAPH questions, in this order: Name, Email, Attending,
      Companion, Message. Use short answer for all, so any text is
      accepted.
   2. Click the three dots (top right) → "Get pre-filled link".
      Type a sample answer in EVERY question → "Get link" → copy it.
      It looks like:
      https://docs.google.com/forms/d/e/FORM_ID/viewform?usp=pp_url
        &entry.1111=Sample&entry.2222=Sample ...
   3. Copy FORM_ID into viewUrl and actionUrl (actionUrl ends in
      /formResponse instead of /viewform).
   4. Copy each entry.NNNN number into the matching line in CONFIG.
   5. In the form's Responses tab, click the green Sheets icon to
      see every RSVP live in a Google Sheet.
   6. Host the files (GitHub Pages, Netlify, etc.) so the QR code
      opens your real website. Then print the QR code from the page.

   GUEST LIST (GOOGLE SHEET)
   ------------------------------------------------------------
   1. Create a Google Sheet with the header Guest Name in A1 and one
      invited guest per row below. Other columns (e.g. Note) are
      ignored by the website.
   2. Share → General access → "Anyone with the link" → Viewer.
   3. Paste the sheet's link into guestSheetUrl in CONFIG.
   Add or remove guests in the sheet any time; no code changes or
   re-uploading needed. If the sheet can't be read, the site falls
   back to the backup guestList above.
   ============================================================ */
