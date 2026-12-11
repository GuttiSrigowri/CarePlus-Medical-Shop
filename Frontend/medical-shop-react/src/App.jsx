import { useMemo, useState } from 'react';
import { MEDICINES } from './data/medicines';

const PAGES = [
  { id: 'home', label: 'Home' },
  { id: 'location', label: 'Location & GPS' },
  { id: 'license', label: 'License' },
  { id: 'about', label: 'About & Experience' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export default function App() {
  const [page, setPage] = useState('home');
  const [query, setQuery] = useState('');
  const [place, setPlace] = useState('');
  const [gpsCoords, setGpsCoords] = useState(null);
  const [gpsStatus, setGpsStatus] = useState('');
  const [rxStatus, setRxStatus] = useState('Select an image or PDF to attach.');
  const [pin, setPin] = useState('');
  const [pinStatus, setPinStatus] = useState('');
  const [refillMed, setRefillMed] = useState('');
  const [refillCycle, setRefillCycle] = useState('Every 30 days');
  const [refillStatus, setRefillStatus] = useState('');
  const [checkupStatus, setCheckupStatus] = useState('');

  const isOpen = useMemo(() => {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();
    return day === 0 ? hour >= 8 && hour < 22 : hour >= 7 && hour < 23;
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const hits = MEDICINES.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.salt.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
    );
    if (hits.length > 0) return hits;
    return [{ name: query.trim(), salt: 'Unlisted', rate: 'N/A', available: false }];
  }, [query]);

  function handleLocationSearch(e) {
    e.preventDefault();
    if (!place.trim()) return;
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('medical shop near ' + place.trim())}`,
      '_blank',
      'noopener,noreferrer'
    );
    setGpsStatus(`Opening Google Maps for "${place.trim()}"...`);
  }

  function handleGps() {
    if (!navigator.geolocation) {
      setGpsStatus('GPS is not supported by your browser.');
      return;
    }
    setGpsStatus('Detecting your GPS location...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        setGpsCoords({ lat, lng });
        setGpsStatus(`GPS found (${lat}, ${lng}). Opening Google Maps...`);
        window.open(`https://www.google.com/maps/search/medical+shop/@${lat},${lng},15z`, '_blank', 'noopener,noreferrer');
      },
      (err) => setGpsStatus(`Could not get GPS (${err.message}).`),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  function openMapMode(mode) {
    if (mode === 'hotels') {
      const url = place.trim()
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('hotels near ' + place.trim())}`
        : gpsCoords
          ? `https://www.google.com/maps/search/hotels/@${gpsCoords.lat},${gpsCoords.lng},15z`
          : 'https://www.google.com/maps/search/?api=1&query=hotels+near+me';
      window.open(url, '_blank', 'noopener,noreferrer');
      setGpsStatus('Opening nearby Hotels on Google Maps...');
      return;
    }
    const dest = place.trim() ? `medical shop near ${place.trim()}` : 'CarePlus Medical Shop';
    const origin = gpsCoords ? `&origin=${gpsCoords.lat},${gpsCoords.lng}` : '';
    window.open(
      `https://www.google.com/maps/dir/?api=1${origin}&destination=${encodeURIComponent(dest)}&travelmode=${mode}`,
      '_blank',
      'noopener,noreferrer'
    );
    setGpsStatus(`Opening ${mode === 'driving' ? 'Car' : 'Bus'} directions on Google Maps...`);
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand" onClick={() => setPage('home')}>
          <div className="brand-icon" aria-hidden="true">
            <svg width="46" height="46" viewBox="0 0 40 40" fill="none">
              <rect width="40" height="40" rx="12" fill="#0284c7" />
              <path d="M20 31s-9.5-5.7-9.5-13a5.5 5.5 0 0 1 9.5-3.8A5.5 5.5 0 0 1 29.5 18C29.5 25.3 20 31 20 31Z" fill="#fff" />
              <path d="M12.5 19h3.5l2-4 3 8 2-4h4.5" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h1>CarePlus Medical Shop</h1>
            <p className="subtitle">Licensed Pharmacy &amp; Healthcare</p>
          </div>
        </div>
        <button type="button" className={`status-pill ${isOpen ? '' : 'closed'}`} onClick={() => setPage('about')}>
          <span className="dot" />
          <span>{isOpen ? 'Open Now' : 'Emergency Window'}</span>
        </button>
      </header>

      <nav className="top-nav" aria-label="Main navigation">
        {PAGES.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`nav-btn ${page === p.id ? 'active' : ''}`}
            onClick={() => setPage(p.id)}
          >
            {p.label}
          </button>
        ))}
      </nav>

      {page === 'home' && (
        <>
          <section className="hero-card">
            <div>
              <span className="badge">Govt. Approved Pharmacy</span>
              <h2>Trusted Medicines &amp; Care Near You</h2>
              <p style={{ fontSize: '0.9rem', opacity: 0.92 }}>Genuine medicines, certified pharmacists, and fast local support.</p>
            </div>
            <button type="button" className="btn btn-white" onClick={() => setPage('location')}>
              Find Nearby / GPS
            </button>
          </section>

          <section>
            <h3 className="section-title">Quick Medicine Search</h3>
            <input
              type="search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any medicine (e.g. Dolo, Metformin, Augmentin, Allegra)..."
            />
            {searchResults.length > 0 && (
              <div className="search-results">
                {searchResults.map((m, idx) => (
                  <div className="search-item" key={idx}>
                    <div>
                      <strong>{m.name}</strong>
                      <small>{m.salt} • Rate: {m.rate}</small>
                    </div>
                    <span className={`stock-pill ${m.available ? 'in' : 'out'}`}>
                      {m.available ? 'Available' : 'Not Available'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <h3 className="section-title">Medical Shop Pages &amp; Services</h3>
            <div className="unified-grid">
              <button type="button" className="feature-card" onClick={() => setPage('location')}>
                <div className="icon-box" style={{ background: '#dbeafe', color: '#1d4ed8' }}>📍</div>
                <div><h4>Nearby Location &amp; GPS</h4><p className="subtitle">Place, GPS, Car, Bus &amp; Hotels</p></div>
              </button>
              <button type="button" className="feature-card" onClick={() => setPage('license')}>
                <div className="icon-box" style={{ background: '#ccfbf1', color: '#0f766e' }}>🛡️</div>
                <div><h4>Government License</h4><p className="subtitle">Drug License &amp; Pharmacist Reg.</p></div>
              </button>
              <button type="button" className="feature-card" onClick={() => setPage('about')}>
                <div className="icon-box" style={{ background: '#fef3c7', color: '#b45309' }}>🏆</div>
                <div><h4>Experiences &amp; About</h4><p className="subtitle">12+ years service &amp; 4.9★ trust</p></div>
              </button>
              <button type="button" className="feature-card" onClick={() => setPage('contact')}>
                <div className="icon-box" style={{ background: '#dcfce7', color: '#15803d' }}>📞</div>
                <div><h4>Contact Information</h4><p className="subtitle">Call, email &amp; emergency helpline</p></div>
              </button>
              <button type="button" className="feature-card" onClick={() => setPage('services')}>
                <div className="icon-box" style={{ background: '#ffe4e6', color: '#be123c' }}>💊</div>
                <div><h4>Patient Services</h4><p className="subtitle">Rx Upload, Delivery, Refills &amp; 24/7</p></div>
              </button>
            </div>
          </section>
        </>
      )}

      {page === 'location' && (
        <section className="page-card">
          <h2>Find Nearby Medical Shop on Google Maps</h2>
          <form onSubmit={handleLocationSearch} className="form-stack">
            <label className="field">
              <span>Enter Location, Area, City or PIN Code</span>
              <input value={place} onChange={(e) => setPlace(e.target.value)} placeholder="e.g. Andheri West, Mumbai or 400053" required />
            </label>
            <button type="submit" className="btn btn-primary">Find Place on Google Maps</button>
          </form>
          <button type="button" className="btn" style={{ background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe', width: '100%' }} onClick={handleGps}>
            Use My Current GPS Location
          </button>
          <div className="map-modes">
            <button type="button" className="mode-btn" onClick={() => openMapMode('driving')}><span>🚗</span><span>Car</span></button>
            <button type="button" className="mode-btn" onClick={() => openMapMode('transit')}><span>🚌</span><span>Bus</span></button>
            <button type="button" className="mode-btn" onClick={() => openMapMode('hotels')}><span>🏨</span><span>Hotels</span></button>
          </div>
          {gpsStatus && <p className="subtitle">{gpsStatus}</p>}
        </section>
      )}

      {page === 'license' && (
        <section className="page-card">
          <h2>Government License &amp; Compliance</h2>
          <div className="info-row"><span>Drug License (Form 20/21)</span><strong>DL-MH-2024-089412</strong></div>
          <div className="info-row"><span>Registered Pharmacist</span><strong>Dr. A. Sharma (Reg. #45821)</strong></div>
          <div className="info-row"><span>GSTIN</span><strong>27AABCC1234D1Z5</strong></div>
          <div className="info-row"><span>Valid Until</span><strong>31 Dec 2028</strong></div>
        </section>
      )}

      {page === 'about' && (
        <section className="page-card">
          <h2>About &amp; Experiences</h2>
          <p className="subtitle">Founded in 2014, CarePlus Medical Shop provides 100% genuine medicines and compassionate pharmacist consultation.</p>
          <div className="stats-row">
            <div className="stat"><strong>12+</strong><span>Years Serving</span></div>
            <div className="stat"><strong>50k+</strong><span>Patients Helped</span></div>
            <div className="stat"><strong>4.9★</strong><span>Google Rating</span></div>
          </div>
          <div className="info-row"><span>Monday – Saturday</span><strong>7:00 AM – 11:00 PM</strong></div>
          <div className="info-row"><span>Sunday</span><strong>8:00 AM – 10:00 PM</strong></div>
        </section>
      )}

      {page === 'services' && (
        <div className="form-stack">
          <section className="page-card">
            <h2>Upload Prescription</h2>
            <form className="form-stack" onSubmit={(e) => { e.preventDefault(); setRxStatus('Prescription submitted! Our pharmacist will call shortly.'); }}>
              <label className="field"><span>Prescription Photo / PDF</span><input type="file" accept="image/*,.pdf" required onChange={(e) => setRxStatus(e.target.files?.[0]?.name || 'Attached')} /></label>
              <p className="subtitle">{rxStatus}</p>
              <button type="submit" className="btn btn-primary">Submit Prescription</button>
            </form>
          </section>

          <section className="page-card">
            <h2>Home Delivery &amp; Refill Reminders</h2>
            <form className="form-stack" onSubmit={(e) => { e.preventDefault(); setPinStatus(`Delivery available to "${pin}" — ETA 35–45 mins.`); }}>
              <label className="field"><span>Check Delivery PIN</span><input value={pin} onChange={(e) => setPin(e.target.value)} placeholder="e.g. 400001" required /></label>
              <button type="submit" className="btn btn-primary">Check Availability</button>
              {pinStatus && <p className="subtitle">{pinStatus}</p>}
            </form>
            <form className="form-stack" onSubmit={(e) => { e.preventDefault(); setRefillStatus(`Reminder saved for ${refillMed} (${refillCycle}).`); setRefillMed(''); }}>
              <label className="field"><span>Refill Medicine</span><input value={refillMed} onChange={(e) => setRefillMed(e.target.value)} placeholder="e.g. Metformin 500mg" required /></label>
              <label className="field"><span>Cycle</span><select value={refillCycle} onChange={(e) => setRefillCycle(e.target.value)}><option>Every 15 days</option><option>Every 30 days</option><option>Every 60 days</option></select></label>
              <button type="submit" className="btn btn-primary">Save Refill Reminder</button>
              {refillStatus && <p className="subtitle">{refillStatus}</p>}
            </form>
          </section>

          <section className="page-card">
            <h2>Health Checkups &amp; 24/7 Emergency</h2>
            <button type="button" className="btn btn-primary" onClick={() => setCheckupStatus('Walk-in slot reserved for today!')}>Request Walk-In Checkup Slot</button>
            {checkupStatus && <p className="subtitle">{checkupStatus}</p>}
            <a className="btn btn-danger" href="tel:+919876500000">Call 24/7 Emergency (+91 98765 00000)</a>
          </section>
        </div>
      )}

      {page === 'contact' && (
        <section className="page-card">
          <h2>Contact Information</h2>
          <div className="info-row"><span>Phone</span><a href="tel:+919876543210">+91 98765 43210</a></div>
          <div className="info-row"><span>Emergency</span><a href="tel:+919876500000">+91 98765 00000</a></div>
          <div className="info-row"><span>Email</span><a href="mailto:care@careplusmedical.example">care@careplusmedical.example</a></div>
          <div className="info-row"><span>Address</span><strong>12 Health Avenue, Main Market</strong></div>
          <a className="btn btn-primary" href="https://www.google.com/maps/search/?api=1&query=CarePlus+Medical+Shop" target="_blank" rel="noopener noreferrer">
            Get Directions on Google Maps
          </a>
        </section>
      )}
    </div>
  );
}
