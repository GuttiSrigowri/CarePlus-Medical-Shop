const backdrop = document.getElementById("modalBackdrop");
const modals = document.querySelectorAll(".modal");

// Comprehensive pharmacy catalog (100+ medicines; Green = Available, Red = Not Available)
const MEDICINES = [
  // Fever, Pain & Inflammation
  { name: "Paracetamol 500mg (Crocin / Calpol)", salt: "Acetaminophen", category: "Fever & Pain", rate: "₹25", available: true },
  { name: "Dolo 650mg Tablet", salt: "Paracetamol 650mg", category: "Fever & Pain", rate: "₹34", available: true },
  { name: "Combiflam Tablet", salt: "Ibuprofen 400mg + Paracetamol 325mg", category: "Fever & Pain", rate: "₹45", available: true },
  { name: "Ibuprofen 400mg (Brufen)", salt: "Ibuprofen", category: "Fever & Pain", rate: "₹38", available: true },
  { name: "Diclofenac 50mg (Voveran)", salt: "Diclofenac Sodium", category: "Fever & Pain", rate: "₹55", available: true },
  { name: "Aceclofenac + Paracetamol (Zerodol-P)", salt: "Aceclofenac 100mg + Paracetamol 325mg", category: "Fever & Pain", rate: "₹65", available: true },
  { name: "Zerodol-SP Tablet", salt: "Aceclofenac + Paracetamol + Serratiopeptidase", category: "Fever & Pain", rate: "₹115", available: true },
  { name: "Nimesulide 100mg (Nise)", salt: "Nimesulide", category: "Fever & Pain", rate: "₹48", available: false },
  { name: "Ketorolac 10mg (Ketorol-DT)", salt: "Ketorolac Tromethamine", category: "Fever & Pain", rate: "₹92", available: true },
  { name: "Tramadol + Paracetamol (Ultracet)", salt: "Tramadol 37.5mg + Paracetamol 325mg", category: "Fever & Pain", rate: "₹140", available: false },
  { name: "Saridon Tablet", salt: "Paracetamol + Propyphenazone + Caffeine", category: "Fever & Pain", rate: "₹42", available: true },
  { name: "Mefenamic Acid + Dicyclomine (Meftal-Spas)", salt: "Mefenamic Acid + Dicyclomine", category: "Pain & Cramps", rate: "₹54", available: true },

  // Antibiotics
  { name: "Amoxicillin 500mg (Mox)", salt: "Amoxicillin", category: "Antibiotic", rate: "₹85", available: true },
  { name: "Augmentin 625 Duo", salt: "Amoxicillin 500mg + Clavulanic Acid 125mg", category: "Antibiotic", rate: "₹205", available: true },
  { name: "Azithromycin 500mg (Azithral / Azee)", salt: "Azithromycin", category: "Antibiotic", rate: "₹118", available: true },
  { name: "Cefixime 200mg (Taxim-O / Zifi)", salt: "Cefixime", category: "Antibiotic", rate: "₹110", available: false },
  { name: "Ciprofloxacin 500mg (Ciplox)", salt: "Ciprofloxacin", category: "Antibiotic", rate: "₹48", available: true },
  { name: "Ofloxacin 200mg (Oflox)", salt: "Ofloxacin", category: "Antibiotic", rate: "₹62", available: true },
  { name: "Ofloxacin + Ornidazole (O2 / Ornof)", salt: "Ofloxacin + Ornidazole", category: "Antibiotic", rate: "₹125", available: true },
  { name: "Levofloxacin 500mg (Levomac)", salt: "Levofloxacin", category: "Antibiotic", rate: "₹96", available: true },
  { name: "Doxycycline 100mg (Doxt-SL)", salt: "Doxycycline", category: "Antibiotic", rate: "₹78", available: true },
  { name: "Cefuroxime 500mg (Ceftum)", salt: "Cefuroxime Axetil", category: "Antibiotic", rate: "₹265", available: false },
  { name: "Metronidazole 400mg (Flagyl)", salt: "Metronidazole", category: "Antibiotic", rate: "₹26", available: true },
  { name: "Clarithromycin 500mg (Claribid)", salt: "Clarithromycin", category: "Antibiotic", rate: "₹240", available: false },
  { name: "Nitrofurantoin 100mg (Niftas)", salt: "Nitrofurantoin", category: "Antibiotic", rate: "₹98", available: true },

  // Diabetes
  { name: "Metformin 500mg SR (Glycomet)", salt: "Metformin Hydrochloride", category: "Diabetes", rate: "₹45", available: true },
  { name: "Glycomet-GP 1 Tablet", salt: "Glimepiride 1mg + Metformin 500mg", category: "Diabetes", rate: "₹135", available: true },
  { name: "Glycomet-GP 2 Tablet", salt: "Glimepiride 2mg + Metformin 500mg", category: "Diabetes", rate: "₹168", available: true },
  { name: "Glimepiride 2mg (Amaryl)", salt: "Glimepiride", category: "Diabetes", rate: "₹112", available: true },
  { name: "Sitagliptin + Metformin (Janumet 50/500)", salt: "Sitagliptin + Metformin", category: "Diabetes", rate: "₹340", available: true },
  { name: "Vildagliptin 50mg (Galvus)", salt: "Vildagliptin", category: "Diabetes", rate: "₹280", available: false },
  { name: "Dapagliflozin 10mg (Forxiga)", salt: "Dapagliflozin", category: "Diabetes", rate: "₹410", available: true },
  { name: "Insulin Glargine Pen (Lantus)", salt: "Insulin Glargine", category: "Diabetes", rate: "₹620", available: true },
  { name: "Human Mixtard 30/70 Vial", salt: "Insulin Human", category: "Diabetes", rate: "₹185", available: true },

  // Blood Pressure & Heart
  { name: "Amlodipine 5mg (Amlokind / Stamlo)", salt: "Amlodipine Besylate", category: "Blood Pressure", rate: "₹28", available: false },
  { name: "Telmisartan 40mg (Telma / Telmikind)", salt: "Telmisartan", category: "Blood Pressure", rate: "₹95", available: true },
  { name: "Telma-H Tablet", salt: "Telmisartan 40mg + Hydrochlorothiazide 12.5mg", category: "Blood Pressure", rate: "₹145", available: true },
  { name: "Telma-AM Tablet", salt: "Telmisartan 40mg + Amlodipine 5mg", category: "Blood Pressure", rate: "₹160", available: true },
  { name: "Losartan 50mg (Losar)", salt: "Losartan Potassium", category: "Blood Pressure", rate: "₹74", available: true },
  { name: "Metoprolol 50mg XL (Betaloc)", salt: "Metoprolol Succinate", category: "Heart & BP", rate: "₹115", available: true },
  { name: "Atenolol 50mg (Aten)", salt: "Atenolol", category: "Heart & BP", rate: "₹32", available: true },
  { name: "Aspirin 75mg (Ecosprin 75)", salt: "Acetylsalicylic Acid", category: "Heart & Blood Thinner", rate: "₹18", available: true },
  { name: "Clopidogrel 75mg (Clopilet)", salt: "Clopidogrel", category: "Heart & Blood Thinner", rate: "₹88", available: true },
  { name: "Ecosprin AV 75/10", salt: "Aspirin 75mg + Atorvastatin 10mg", category: "Heart & Cholesterol", rate: "₹68", available: true },
  { name: "Atorvastatin 10mg (Atorva)", salt: "Atorvastatin", category: "Cholesterol", rate: "₹64", available: true },
  { name: "Rosuvastatin 10mg (Rosuvas)", salt: "Rosuvastatin", category: "Cholesterol", rate: "₹175", available: true },
  { name: "Furosemide 40mg (Lasix)", salt: "Furosemide", category: "Heart & Diuretic", rate: "₹24", available: true },
  { name: "Nitroglycerin 2.6mg (Nitrocontin)", salt: "Glyceryl Trinitrate", category: "Heart Care", rate: "₹190", available: false },

  // Allergy, Cold & Respiratory
  { name: "Cetirizine 10mg (Cetzine / Okacet)", salt: "Cetirizine Hydrochloride", category: "Allergy & Cold", rate: "₹20", available: true },
  { name: "Levocetirizine 5mg (Levocet)", salt: "Levocetirizine", category: "Allergy & Cold", rate: "₹36", available: true },
  { name: "Fexofenadine 120mg (Allegra)", salt: "Fexofenadine", category: "Allergy & Cold", rate: "₹145", available: false },
  { name: "Allegra 180mg Tablet", salt: "Fexofenadine 180mg", category: "Allergy & Cold", rate: "₹210", available: true },
  { name: "Montair LC Tablet", salt: "Montelukast 10mg + Levocetirizine 5mg", category: "Allergy & Asthma", rate: "₹160", available: true },
  { name: "Sinarest New Tablet", salt: "Paracetamol + Phenylephrine + Chlorpheniramine", category: "Cold & Flu", rate: "₹62", available: true },
  { name: "Cheston Cold Tablet", salt: "Cetirizine + Phenylephrine + Paracetamol", category: "Cold & Flu", rate: "₹58", available: true },
  { name: "D-Cold Total Tablet", salt: "Paracetamol + Phenylephrine + Caffeine", category: "Cold & Flu", rate: "₹48", available: true },
  { name: "Benadryl Cough Syrup 100ml", salt: "Diphenhydramine + Ammonium Chloride", category: "Cough Syrup", rate: "₹128", available: true },
  { name: "Ascoril LS Syrup 100ml", salt: "Levosalbutamol + Ambroxol + Guaifenesin", category: "Cough Syrup", rate: "₹118", available: true },
  { name: "Grilinctus Syrup 100ml", salt: "Dextromethorphan + Chlorpheniramine", category: "Cough Syrup", rate: "₹132", available: true },
  { name: "Asthalin Inhaler (Salbutamol)", salt: "Salbutamol 100mcg", category: "Asthma & Inhaler", rate: "₹155", available: true },
  { name: "Budecort 200 Inhaler", salt: "Budesonide", category: "Asthma & Inhaler", rate: "₹365", available: false },
  { name: "Otrivin Nasal Spray", salt: "Xylometazoline", category: "Nasal Care", rate: "₹98", available: true },

  // Acidity, Gastric & Digestion
  { name: "Pantoprazole 40mg (Pan-40)", salt: "Pantoprazole Sodium", category: "Acidity & Gastric", rate: "₹90", available: true },
  { name: "Pan-D Capsule", salt: "Pantoprazole 40mg + Domperidone 30mg", category: "Acidity & Gastric", rate: "₹195", available: true },
  { name: "Omeprazole 20mg (Omez)", salt: "Omeprazole", category: "Acidity & Gastric", rate: "₹52", available: true },
  { name: "Rabeprazole + Domperidone (Razo-D)", salt: "Rabeprazole 20mg + Domperidone 30mg", category: "Acidity & Gastric", rate: "₹180", available: true },
  { name: "Esomeprazole 40mg (Nexpro)", salt: "Esomeprazole", category: "Acidity & Gastric", rate: "₹148", available: false },
  { name: "Digene Antacid Gel 200ml", salt: "Magnesium Hydroxide + Simethicone", category: "Acidity & Gastric", rate: "₹135", available: true },
  { name: "Gelusil MPS Liquid 200ml", salt: "Aluminium Hydroxide + Simethicone", category: "Acidity & Gastric", rate: "₹125", available: true },
  { name: "Ondansetron 4mg (Emeset / Vomikind)", salt: "Ondansetron", category: "Nausea & Vomiting", rate: "₹54", available: true },
  { name: "Domperidone 10mg (Domstal)", salt: "Domperidone", category: "Nausea & Vomiting", rate: "₹38", available: true },
  { name: "Loperamide 2mg (Imodium / Eldoper)", salt: "Loperamide", category: "Diarrhea", rate: "₹24", available: true },
  { name: "Lactulose Syrup (Duphalac / Cremaffin)", salt: "Lactulose", category: "Constipation", rate: "₹215", available: true },
  { name: "Enterogermina Suspension", salt: "Bacillus Clausii Probiotic", category: "Gut Health", rate: "₹58", available: true },

  // Thyroid, Neuro & Sleep
  { name: "Thyronorm 50mcg Tablet", salt: "Levothyroxine Sodium", category: "Thyroid", rate: "₹115", available: true },
  { name: "Thyronorm 100mcg Tablet", salt: "Levothyroxine Sodium", category: "Thyroid", rate: "₹135", available: true },
  { name: "Eltroxin 75mcg Tablet", salt: "Levothyroxine", category: "Thyroid", rate: "₹128", available: false },
  { name: "Gabapentin + Nortriptyline (Gabantin NT)", salt: "Gabapentin + Nortriptyline", category: "Nerve Pain", rate: "₹198", available: true },
  { name: "Pregabalin 75mg (Pregalin)", salt: "Pregabalin", category: "Nerve Pain", rate: "₹165", available: true },
  { name: "Betahistine 16mg (Vertin)", salt: "Betahistine", category: "Vertigo", rate: "₹220", available: true },

  // Vitamins, Minerals & Supplements
  { name: "Vitamin D3 60,000 IU (Uprise-D3)", salt: "Cholecalciferol", category: "Vitamins & Supplements", rate: "₹120", available: true },
  { name: "Shelcal 500 Tablet", salt: "Calcium 500mg + Vitamin D3", category: "Vitamins & Supplements", rate: "₹130", available: false },
  { name: "Zincovit Tablet", salt: "Multivitamins + Minerals + Zinc", category: "Vitamins & Supplements", rate: "₹108", available: true },
  { name: "Becosules Capsules", salt: "Vitamin B-Complex + Vitamin C", category: "Vitamins & Supplements", rate: "₹52", available: true },
  { name: "Limcee 500mg Chewable", salt: "Vitamin C (Ascorbic Acid)", category: "Vitamins & Supplements", rate: "₹25", available: true },
  { name: "Evion 400 Capsule", salt: "Vitamin E (Tocopherol)", category: "Vitamins & Supplements", rate: "₹36", available: true },
  { name: "Neurobion Forte Tablet", salt: "Vitamin B1 + B6 + B12", category: "Nerve & Vitamins", rate: "₹42", available: true },
  { name: "Folic Acid 5mg (Folvite)", salt: "Folic Acid", category: "Supplements", rate: "₹22", available: true },
  { name: "Orofer XT Tablet", salt: "Ferrous Ascorbate + Folic Acid", category: "Iron Supplement", rate: "₹155", available: true },

  // Skin, Eye, Ear & First Aid
  { name: "Betadine Ointment 20g", salt: "Povidone-Iodine 5%", category: "First Aid", rate: "₹95", available: true },
  { name: "Soframycin Skin Cream 30g", salt: "Framycetin", category: "Skin & First Aid", rate: "₹58", available: true },
  { name: "Mupirocin Ointment (T-Bact)", salt: "Mupirocin 2%", category: "Skin Antibiotic", rate: "₹135", available: true },
  { name: "Clotrimazole Cream (Candid)", salt: "Clotrimazole 1%", category: "Antifungal", rate: "₹92", available: true },
  { name: "Candid-B Cream", salt: "Clotrimazole + Beclometasone", category: "Skin Care", rate: "₹138", available: false },
  { name: "Ketoconazole Shampoo (Nizral)", salt: "Ketoconazole 2%", category: "Scalp Care", rate: "₹245", available: true },
  { name: "Volini Pain Relief Spray 60g", salt: "Diclofenac + Methyl Salicylate", category: "Pain Relief", rate: "₹195", available: true },
  { name: "Moov Pain Relief Cream 50g", salt: "Diclofenac / Wintergreen Oil", category: "Pain Relief", rate: "₹175", available: true },
  { name: "Refresh Tears Eye Drops", salt: "Carboxymethylcellulose 0.5%", category: "Eye Care", rate: "₹145", available: true },
  { name: "Moxifloxacin Eye Drops (Vigamox)", salt: "Moxifloxacin 0.5%", category: "Eye Care", rate: "₹115", available: true },
  { name: "Ciplox Eye/Ear Drops", salt: "Ciprofloxacin 0.3%", category: "Eye & Ear Care", rate: "₹24", available: true },
  { name: "Electral ORS Sachet", salt: "Oral Rehydration Salts", category: "Hydration & First Aid", rate: "₹22", available: true },
  { name: "Savlon Antiseptic Liquid 100ml", salt: "Chlorhexidine + Cetrimide", category: "First Aid", rate: "₹65", available: true },
  { name: "Dettol Antiseptic Liquid 100ml", salt: "Chloroxylenol", category: "First Aid", rate: "₹68", available: true }
];

function openModal(modalId) {
  if (!backdrop) return;
  modals.forEach((m) => {
    m.hidden = m.id !== modalId;
  });
  backdrop.hidden = false;
}

function closeModals() {
  if (!backdrop) return;
  backdrop.hidden = true;
  modals.forEach((m) => {
    m.hidden = true;
  });
}

document.querySelectorAll("[data-modal]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    openModal(trigger.getAttribute("data-modal"));
  });
});

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", closeModals);
});

if (backdrop) {
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) {
      closeModals();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && backdrop && !backdrop.hidden) {
    closeModals();
  }
});

// Live Store Open/Closed Status
function updateStoreStatus() {
  const now = new Date();
  const day = now.getDay(); // 0 = Sun
  const hour = now.getHours();
  const isOpen = day === 0 ? hour >= 8 && hour < 22 : hour >= 7 && hour < 23;

  const pill = document.getElementById("storeStatus");
  const pillText = document.getElementById("storeStatusText");
  const liveState = document.getElementById("timingsLiveState");

  const label = isOpen ? "Open Now" : "Emergency Window";
  if (pillText) pillText.textContent = label;
  if (liveState) liveState.textContent = isOpen ? "Open Now (Main Counter)" : "Closed • Emergency Window Open";
  if (pill) pill.classList.toggle("closed", !isOpen);
}
updateStoreStatus();

// Medicine Search
const searchInput = document.getElementById("medicineSearchInput");
const searchResults = document.getElementById("medicineSearchResults");

function renderMedicineResults(query) {
  const trimmed = query.trim();
  const q = trimmed.toLowerCase();
  if (!q) {
    searchResults.hidden = true;
    searchResults.innerHTML = "";
    return;
  }

  const matches = MEDICINES.filter(
    (m) =>
      m.name.toLowerCase().includes(q) ||
      m.salt.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q)
  );

  searchResults.hidden = false;
  if (matches.length === 0) {
    searchResults.innerHTML = `
      <div class="search-item">
        <div>
          <strong>${trimmed}</strong>
          <small>Rate: N/A</small>
        </div>
        <span class="stock-pill out">Not Available</span>
      </div>`;
    return;
  }

  searchResults.innerHTML = matches
    .map(
      (m) => `
      <div class="search-item">
        <div>
          <strong>${m.name}</strong>
          <small>${m.salt} • Rate: ${m.rate}</small>
        </div>
        <span class="stock-pill ${m.available ? "in" : "out"}">${m.available ? "Available" : "Not Available"}</span>
      </div>`
    )
    .join("");
}

if (searchInput && searchResults) {
  searchInput.addEventListener("input", () => {
    renderMedicineResults(searchInput.value);
  });
}

// Prescription Upload Form
const rxFile = document.getElementById("rxFile");
const rxStatus = document.getElementById("rxStatus");
const rxForm = document.getElementById("rxForm");

if (rxFile && rxStatus) {
  rxFile.addEventListener("change", () => {
    const file = rxFile.files?.[0];
    rxStatus.textContent = file
      ? `Selected: ${file.name} (${Math.round(file.size / 1024)} KB)`
      : "Select an image or PDF to attach.";
  });
}

if (rxForm && rxStatus) {
  rxForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const patient = document.getElementById("rxPatientName")?.value.trim() || "Patient";
    rxStatus.textContent = `Prescription received for ${patient}! Our pharmacist will call shortly.`;
    rxForm.reset();
  });
}

// Home Delivery PIN Check
const deliveryForm = document.getElementById("deliveryForm");
const deliveryStatus = document.getElementById("deliveryStatus");
if (deliveryForm && deliveryStatus) {
  deliveryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const pin = document.getElementById("pinInput")?.value.trim();
    deliveryStatus.textContent = `Delivery available to "${pin}" — Estimated arrival: 35–45 mins.`;
  });
}

// Refill Reminder Form
const refillForm = document.getElementById("refillForm");
const refillStatus = document.getElementById("refillStatus");
if (refillForm && refillStatus) {
  refillForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const med = document.getElementById("refillMed")?.value.trim();
    const cycle = document.getElementById("refillCycle")?.value;
    refillStatus.textContent = `Reminder set for ${med} (${cycle}).`;
    refillForm.reset();
  });
}

// Health Checkup Walk-in Request
const bookCheckupBtn = document.getElementById("bookCheckupBtn");
const checkupStatus = document.getElementById("checkupStatus");
if (bookCheckupBtn && checkupStatus) {
  bookCheckupBtn.addEventListener("click", () => {
    checkupStatus.textContent = "Walk-in slot reserved for today! Please visit the pharmacist desk.";
  });
}

// Nearby Location: Manual Location Entry + GPS + Car / Bus / Hotels -> Google Maps
const locationForm = document.getElementById("locationForm");
const locationInput = document.getElementById("locationInput");
const gpsLocationBtn = document.getElementById("gpsLocationBtn");
const gpsStatus = document.getElementById("gpsStatus");
let lastGpsCoords = null;

if (locationForm && locationInput) {
  locationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const place = locationInput.value.trim();
    if (!place) return;
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("medical shop near " + place)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    if (gpsStatus) gpsStatus.textContent = `Opening Google Maps for "${place}"...`;
  });
}

if (gpsLocationBtn && gpsStatus) {
  gpsLocationBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
      gpsStatus.textContent = "GPS is not supported by your browser. Please enter a location above.";
      return;
    }

    gpsStatus.textContent = "Detecting your GPS location...";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        lastGpsCoords = { lat, lng };
        gpsStatus.textContent = `GPS found (${lat}, ${lng}). Opening Google Maps...`;
        const url = `https://www.google.com/maps/search/medical+shop/@${lat},${lng},15z`;
        window.open(url, "_blank", "noopener,noreferrer");
      },
      (err) => {
        gpsStatus.textContent = `Could not get GPS location (${err.message}). Please allow location access or enter a place above.`;
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

document.querySelectorAll("[data-map-mode]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.getAttribute("data-map-mode");
    const place = locationInput?.value.trim();

    if (mode === "hotels") {
      const url = place
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("hotels near " + place)}`
        : lastGpsCoords
          ? `https://www.google.com/maps/search/hotels/@${lastGpsCoords.lat},${lastGpsCoords.lng},15z`
          : `https://www.google.com/maps/search/?api=1&query=hotels+near+me`;
      window.open(url, "_blank", "noopener,noreferrer");
      if (gpsStatus) gpsStatus.textContent = "Opening nearby Hotels on Google Maps...";
      return;
    }

    const dest = place ? `medical shop near ${place}` : "CarePlus Medical Shop";
    const originParam = lastGpsCoords ? `&origin=${lastGpsCoords.lat},${lastGpsCoords.lng}` : "";
    const url = `https://www.google.com/maps/dir/?api=1${originParam}&destination=${encodeURIComponent(dest)}&travelmode=${mode}`;
    window.open(url, "_blank", "noopener,noreferrer");
    if (gpsStatus) {
      gpsStatus.textContent = `Opening ${mode === "driving" ? "Car" : "Bus"} directions on Google Maps...`;
    }
  });
});

// Medical Shop Logo Picker (6 SVG Logos)
const SHOP_LOGOS = [
  {
    id: "cross-pill",
    label: "Cross & Pill",
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="12" fill="#0f766e"/><rect x="17" y="7" width="6" height="16" rx="2" fill="#fff"/><rect x="12" y="12" width="16" height="6" rx="2" fill="#fff"/><g transform="rotate(-35 26 27)"><rect x="18" y="23.5" width="16" height="7" rx="3.5" fill="#ccfbf1"/><path d="M26 23.5H30.5C32.433 23.5 34 25.067 34 27C34 28.933 32.433 30.5 30.5 30.5H26V23.5Z" fill="#38bdf8"/></g></svg>`
  },
  {
    id: "rx-mortar",
    label: "Rx Pharmacy",
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="12" fill="#047857"/><path d="M10 19h20l-2.5 9a4 4 0 0 1-3.8 3h-7.4a4 4 0 0 1-3.8-3L10 19Z" fill="#fff"/><path d="M24 9l4 2-4 8h-3l3-10Z" fill="#a7f3d0"/><rect x="18.5" y="21.5" width="3" height="7" rx="1" fill="#047857"/><rect x="16.5" y="23.5" width="7" height="3" rx="1" fill="#047857"/></svg>`
  },
  {
    id: "heart-pulse",
    label: "Heart Care",
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="12" fill="#0284c7"/><path d="M20 31s-9.5-5.7-9.5-13a5.5 5.5 0 0 1 9.5-3.8A5.5 5.5 0 0 1 29.5 18C29.5 25.3 20 31 20 31Z" fill="#fff"/><path d="M12.5 19h3.5l2-4 3 8 2-4h4.5" stroke="#0284c7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  {
    id: "shield-cross",
    label: "Med Shield",
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="12" fill="#0d9488"/><path d="M20 7.5 10 11v8.5c0 6.5 4.3 11 10 13 5.7-2 10-6.5 10-13V11l-10-3.5Z" fill="#fff" fill-opacity=".2" stroke="#fff" stroke-width="1.8"/><path d="M20 14v11M14.5 19.5h11" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: "shop-front",
    label: "Medical Store",
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="12" fill="#1d4ed8"/><path d="M9 15l2-5h18l2 5H9Z" fill="#93c5fd"/><rect x="10" y="15" width="20" height="15" rx="2" fill="#fff"/><rect x="18.5" y="18" width="3" height="9" rx="1" fill="#1d4ed8"/><rect x="15.5" y="21" width="9" height="3" rx="1" fill="#1d4ed8"/></svg>`
  },
  {
    id: "leaf-cross",
    label: "Wellness Leaf",
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="12" fill="#15803d"/><path d="M29 11c-9 0-16 5-16 14 0 2 1 4 3 4 9 0 13-7 13-18Z" fill="#fff"/><path d="M19.5 16v7M16 19.5h7" stroke="#15803d" stroke-width="2.6" stroke-linecap="round"/></svg>`
  }
];

const brandLogoBtn = document.getElementById("brandLogoBtn");
const logoGrid = document.getElementById("logoGrid");

function applyShopLogo(logoId) {
  const chosen = SHOP_LOGOS.find((l) => l.id === logoId) || SHOP_LOGOS[0];
  if (brandLogoBtn) brandLogoBtn.innerHTML = chosen.svg;
  localStorage.setItem("careplus_logo", chosen.id);
  if (logoGrid) {
    logoGrid.querySelectorAll(".logo-option").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-logo-id") === chosen.id);
    });
  }
}

if (logoGrid) {
  logoGrid.innerHTML = SHOP_LOGOS.map(
    (l) => `
    <button type="button" class="logo-option" data-logo-id="${l.id}">
      ${l.svg}
      <span>${l.label}</span>
    </button>`
  ).join("");

  logoGrid.querySelectorAll(".logo-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyShopLogo(btn.getAttribute("data-logo-id"));
      closeModals();
    });
  });
}

applyShopLogo("heart-pulse");
