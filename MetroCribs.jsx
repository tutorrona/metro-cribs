import { useState, useEffect, useRef } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const LISTINGS = [
  {
    id: "BGC-101", city: "BGC / Taguig", area: "Bonifacio Global City",
    price: 45000, beds: 1, baths: 1, sqm: 38,
    floor: 12, building: "Park Terraces Tower 1",
    tags: ["Pet-Friendly", "Gym", "Pool"],
    amenities: ["24/7 Security", "Concierge", "Parking", "Gym", "Rooftop Pool"],
    desc: "A stunning 1BR unit on the 12th floor with sweeping city views. Fully furnished with premium Italian fixtures, a smart home system, and floor-to-ceiling glass panels. Steps from Bonifacio High Street.",
    highlight: "City skyline views",
    available: "Immediate",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
    agent: "Reina Santos",
  },
  {
    id: "BGC-205", city: "BGC / Taguig", area: "Bonifacio Global City",
    price: 85000, beds: 2, baths: 2, sqm: 72,
    floor: 24, building: "One Uptown Residences",
    tags: ["Luxury", "Furnished", "Golf View"],
    amenities: ["Sky Lounge", "Infinity Pool", "Valet", "Spa", "Business Center"],
    desc: "An expansive 2BR luxury suite with panoramic Laguna de Bay and golf course views. Features a private balcony, chef's kitchen, and access to the exclusive sky lounge. A true flagship residence.",
    highlight: "Panoramic bay & golf views",
    available: "June 1, 2026",
    img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80",
    agent: "Marco Villanueva",
  },
  {
    id: "MAK-301", city: "Makati", area: "Legazpi Village",
    price: 38000, beds: 1, baths: 1, sqm: 42,
    floor: 8, building: "Shang Salcedo Place",
    tags: ["Strategic Location", "Walk Score 92"],
    amenities: ["Pool", "Gym", "24/7 Security", "Function Room"],
    desc: "A bright, airy 1BR unit in the heart of Legazpi Village. Walk to Salcedo Weekend Market, top restaurants, and BPI headquarters. Ideal for young professionals seeking the Makati CBD lifestyle.",
    highlight: "Steps from Salcedo Market",
    available: "Immediate",
    img: "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=600&q=80",
    agent: "Reina Santos",
  },
  {
    id: "MAK-402", city: "Makati", area: "Rockwell Center",
    price: 120000, beds: 3, baths: 3, sqm: 142,
    floor: 31, building: "One Rockwell West",
    tags: ["Penthouse-Level", "Rare Find", "Luxury"],
    amenities: ["Concierge", "Private Elevator Lobby", "Wine Cellar", "Driver's Quarters"],
    desc: "An ultra-rare 3BR at the iconic One Rockwell. Features a private elevator lobby, separate maids' quarters, a home office, and a wraparound terrace with 270-degree views. The pinnacle of Makati living.",
    highlight: "270° wraparound terrace",
    available: "July 15, 2026",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
    agent: "Marco Villanueva",
  },
  {
    id: "PSG-110", city: "Pasig", area: "Ortigas Center",
    price: 28000, beds: 1, baths: 1, sqm: 34,
    floor: 5, building: "Kasara Urban Resort",
    tags: ["Resort-Style", "Lush Grounds"],
    amenities: ["Lagoon Pool", "Jogging Path", "Basketball Court", "BBQ Area"],
    desc: "A cozy 1BR unit inside the Kasara urban resort enclave. Enjoy resort-style living with a lagoon-style pool and lush gardens, just minutes from Ortigas CBD and the Mandaluyong border.",
    highlight: "Lagoon pool + resort grounds",
    available: "Immediate",
    img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80",
    agent: "Lena Reyes",
  },
  {
    id: "PSG-220", city: "Pasig", area: "Kapitolyo",
    price: 55000, beds: 2, baths: 2, sqm: 65,
    floor: 15, building: "The Ellis Residences",
    tags: ["Foodie Hub", "Trendy", "New Development"],
    amenities: ["Co-Working Space", "Sky Garden", "Gym", "Pet Park"],
    desc: "A modern 2BR in the buzzing Kapitolyo food hub. This brand-new development features a sky garden with Marikina Valley views, co-working spaces, and a dedicated pet park — perfect for the modern remote worker.",
    highlight: "Marikina Valley sky garden",
    available: "May 30, 2026",
    img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80",
    agent: "Lena Reyes",
  },
  {
    id: "QC-150", city: "Quezon City", area: "Eastwood City",
    price: 32000, beds: 1, baths: 1, sqm: 40,
    floor: 18, building: "Eastwood Le Grand Tower 2",
    tags: ["Lifestyle Hub", "Self-Contained"],
    amenities: ["Mall Access", "Cinema", "Gym", "Swimming Pool"],
    desc: "A high-floor 1BR with direct mall access at the self-contained Eastwood City township. The unit features a built-in wardrobe system and study nook. Everything you need is within a 5-minute walk.",
    highlight: "Direct mall & lifestyle access",
    available: "Immediate",
    img: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600&q=80",
    agent: "Andrei Cruz",
  },
  {
    id: "QC-330", city: "Quezon City", area: "Cubao",
    price: 22000, beds: 0, baths: 1, sqm: 28,
    floor: 7, building: "Araneta Center Cubao Residences",
    tags: ["Best Value", "Transit-Oriented"],
    amenities: ["MRT-3 Access", "24/7 Security", "Gym", "Common Lounge"],
    desc: "A smartly designed studio unit in the iconic Araneta Center, directly connected to Cubao MRT-3 station. Ideal for the budget-conscious professional or student. Fits two efficiently.",
    highlight: "MRT-3 direct access",
    available: "Immediate",
    img: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=600&q=80",
    agent: "Andrei Cruz",
  },
];

const CITIES = ["All Cities", "BGC / Taguig", "Makati", "Pasig", "Quezon City"];
const BUDGETS = [
  { label: "Any Budget", max: Infinity },
  { label: "Under ₱30,000", max: 30000 },
  { label: "₱30,000 – ₱60,000", max: 60000, min: 30000 },
  { label: "₱60,000 – ₱100,000", max: 100000, min: 60000 },
  { label: "₱100,000+", min: 100000, max: Infinity },
];
const BEDS = ["Any Beds", "Studio", "1 BR", "2 BR", "3 BR"];

function formatPrice(p) {
  return `₱${p.toLocaleString()}`;
}

function bedLabel(b) {
  if (b === 0) return "Studio";
  return `${b} BR`;
}

// ─── CITY BADGE COLORS ───────────────────────────────────────────────────────
function cityColor(city) {
  if (city.includes("BGC")) return "bg-emerald-500/20 text-emerald-300 border-emerald-500/30";
  if (city.includes("Makati")) return "bg-amber-500/20 text-amber-300 border-amber-500/30";
  if (city.includes("Pasig")) return "bg-sky-500/20 text-sky-300 border-sky-500/30";
  return "bg-violet-500/20 text-violet-300 border-violet-500/30";
}

// ─── TOAST ───────────────────────────────────────────────────────────────────
function Toast({ msg, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 4000);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-start gap-3 bg-emerald-500 text-white px-5 py-4 rounded-2xl shadow-2xl max-w-sm animate-slideUp">
      <span className="text-xl">✓</span>
      <div>
        <p className="font-bold text-sm">Inquiry Submitted!</p>
        <p className="text-xs opacity-90 mt-0.5">{msg}</p>
      </div>
    </div>
  );
}

// ─── LISTING CODE BADGE ──────────────────────────────────────────────────────
function CodeBadge({ code }) {
  return (
    <span className="font-mono text-xs font-bold tracking-widest bg-white/10 border border-white/20 text-white/80 px-2 py-0.5 rounded">
      {code}
    </span>
  );
}

// ─── PROPERTY CARD ───────────────────────────────────────────────────────────
function PropertyCard({ listing, onSelect }) {
  return (
    <div
      onClick={() => onSelect(listing)}
      className="group relative bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden cursor-pointer hover:border-amber-500/60 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)] transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-zinc-800">
        <img
          src={listing.img}
          alt={listing.building}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={e => { e.target.style.display = "none"; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
        {/* City badge */}
        <div className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm ${cityColor(listing.city)}`}>
          {listing.city}
        </div>
        {/* Code badge */}
        <div className="absolute top-3 right-3">
          <CodeBadge code={listing.id} />
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-zinc-500 font-medium mb-1">{listing.area} · Floor {listing.floor}</p>
        <h3 className="text-white font-bold text-base leading-tight mb-3 group-hover:text-amber-400 transition-colors">
          {listing.building}
        </h3>

        {/* Stats row */}
        <div className="flex gap-3 text-xs text-zinc-400 mb-4">
          <span className="flex items-center gap-1">
            <span className="text-zinc-500">🛏</span> {bedLabel(listing.beds)}
          </span>
          <span className="flex items-center gap-1">
            <span className="text-zinc-500">🚿</span> {listing.baths} Bath
          </span>
          <span className="flex items-center gap-1">
            <span className="text-zinc-500">📐</span> {listing.sqm} sqm
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-amber-400 font-black text-xl">{formatPrice(listing.price)}</p>
            <p className="text-zinc-600 text-xs">/month</p>
          </div>
          <button className="text-xs font-bold bg-amber-500 hover:bg-amber-400 text-black px-4 py-2 rounded-xl transition-colors">
            View Details →
          </button>
        </div>

        {/* Tags */}
        {listing.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3 pt-3 border-t border-zinc-800">
            {listing.tags.map(t => (
              <span key={t} className="text-xs text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded-full">{t}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── INQUIRY FORM ─────────────────────────────────────────────────────────────
function InquiryForm({ listing, onSuccess }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", moveIn: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    if (form.phone.length < 7) e.phone = "Valid phone required";
    if (!form.moveIn) e.moveIn = "Required";
    return e;
  }

  function handleChange(k, v) {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: undefined }));
  }

  function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);

    // GHL Webhook payload
    const payload = {
      ghl_webhook_target: "https://services.leadconnectorhq.com/hooks/YOUR_WEBHOOK_ID",
      timestamp: new Date().toISOString(),
      source: "MetroCribs Website",
      // Hidden fields (auto-captured)
      listing_code: listing.id,
      listing_city: listing.city,
      listing_building: listing.building,
      listing_price_php: listing.price,
      listing_url: `https://metrocribs.ph/listings/${listing.id}`,
      // Lead fields
      contact: {
        full_name: form.name,
        email: form.email,
        phone: form.phone,
        preferred_move_in: form.moveIn,
      },
      // CRM tags for GHL pipeline
      tags: ["MetroCribs Lead", listing.city, `Budget ~${formatPrice(listing.price)}`, `Listing ${listing.id}`],
      pipeline_stage: "New Inquiry",
    };

    console.log("=== GHL WEBHOOK PAYLOAD ===");
    console.log(JSON.stringify(payload, null, 2));
    console.log("===========================");

    setTimeout(() => {
      setLoading(false);
      onSuccess(`Your inquiry for ${listing.id} has been received. ${listing.agent} will contact you within 2 hours.`, payload);
    }, 1200);
  }

  const field = (label, key, type = "text", placeholder = "") => (
    <div>
      <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wider">{label}</label>
      <input
        type={type}
        value={form[key]}
        onChange={e => handleChange(key, e.target.value)}
        placeholder={placeholder}
        className={`w-full bg-zinc-800 border text-white text-sm placeholder-zinc-600 rounded-xl px-4 py-3 outline-none focus:border-amber-500 transition-colors ${errors[key] ? "border-red-500" : "border-zinc-700"}`}
      />
      {errors[key] && <p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
      <div className="mb-5">
        <h3 className="text-white font-black text-lg">Schedule a Viewing</h3>
        <p className="text-zinc-500 text-xs mt-1">A MetroCribs agent will confirm within 2 hours</p>
      </div>

      {/* Hidden context preview */}
      <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl px-4 py-3 mb-5 flex items-center justify-between">
        <div>
          <p className="text-amber-400 font-mono text-sm font-bold">{listing.id}</p>
          <p className="text-zinc-400 text-xs">{listing.building}</p>
        </div>
        <p className="text-amber-400 font-black">{formatPrice(listing.price)}<span className="text-zinc-600 font-normal text-xs">/mo</span></p>
      </div>

      <div className="space-y-4">
        {field("Full Name", "name", "text", "e.g. Maria Santos")}
        {field("Email Address", "email", "email", "you@example.com")}
        {field("Phone Number", "phone", "tel", "+63 917 000 0000")}
        {field("Preferred Move-in Date", "moveIn", "date")}
      </div>

      {/* Hidden fields note */}
      <div className="mt-4 bg-zinc-800/50 rounded-xl px-3 py-2.5">
        <p className="text-zinc-600 text-xs font-mono">
          🔒 Auto-captured: listing_code, city, building, price → GHL pipeline
        </p>
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full mt-5 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-black font-black py-4 rounded-xl transition-all text-sm tracking-wide"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            Sending to GHL...
          </span>
        ) : "Submit Inquiry →"}
      </button>

      <p className="text-center text-zinc-600 text-xs mt-3">
        By submitting, you agree to be contacted by a MetroCribs agent.
      </p>
    </div>
  );
}

// ─── PAYLOAD MODAL ────────────────────────────────────────────────────────────
function PayloadModal({ payload, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-zinc-900 border border-zinc-700 rounded-2xl max-w-lg w-full max-h-[80vh] overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800">
          <div>
            <h3 className="text-white font-bold text-sm">GHL Webhook Payload</h3>
            <p className="text-zinc-500 text-xs">Logged to console + shown here</p>
          </div>
          <button onClick={onClose} className="text-zinc-500 hover:text-white text-xl leading-none">×</button>
        </div>
        <div className="overflow-auto max-h-[60vh] p-5">
          <pre className="text-xs text-emerald-400 font-mono whitespace-pre-wrap break-all">
            {JSON.stringify(payload, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}

// ─── PROPERTY DETAIL VIEW ─────────────────────────────────────────────────────
function DetailView({ listing, onBack, onSuccess }) {
  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Back bar */}
      <div className="sticky top-0 z-30 bg-zinc-950/90 backdrop-blur border-b border-zinc-800 px-6 py-3 flex items-center gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm transition-colors"
        >
          ← Back to Listings
        </button>
        <span className="text-zinc-700">|</span>
        <CodeBadge code={listing.id} />
        <span className="text-zinc-600 text-xs hidden sm:block">{listing.building}</span>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* ── Left: Main Content ── */}
          <div className="flex-1 min-w-0">
            {/* Hero image */}
            <div className="relative rounded-2xl overflow-hidden h-72 sm:h-96 bg-zinc-800 mb-6">
              <img src={listing.img} alt={listing.building} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1.5 rounded-full border backdrop-blur-sm ${cityColor(listing.city)}`}>
                {listing.city}
              </div>
              <div className="absolute bottom-4 left-4">
                <p className="text-white/70 text-sm">{listing.area}</p>
                <h1 className="text-white font-black text-2xl sm:text-3xl">{listing.building}</h1>
              </div>
              <div className="absolute top-4 right-4">
                <span className="bg-amber-500 text-black text-xs font-black px-3 py-1.5 rounded-full">
                  ✨ {listing.highlight}
                </span>
              </div>
            </div>

            {/* Price + stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {[
                { label: "Monthly Rent", value: formatPrice(listing.price), sub: "per month" },
                { label: "Unit Size", value: `${listing.sqm} sqm`, sub: `Floor ${listing.floor}` },
                { label: "Bedrooms", value: bedLabel(listing.beds), sub: `${listing.baths} bathroom${listing.baths > 1 ? "s" : ""}` },
                { label: "Availability", value: listing.available, sub: `Agent: ${listing.agent}` },
              ].map(s => (
                <div key={s.label} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                  <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">{s.label}</p>
                  <p className="text-white font-bold text-base">{s.value}</p>
                  <p className="text-zinc-600 text-xs mt-0.5">{s.sub}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-6">
              <h2 className="text-white font-bold text-base mb-3">About this Property</h2>
              <p className="text-zinc-400 text-sm leading-relaxed">{listing.desc}</p>
            </div>

            {/* Amenities */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-white font-bold text-base mb-4">Building Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {listing.amenities.map(a => (
                  <div key={a} className="flex items-center gap-2 text-sm text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                    {a}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: Sticky Sidebar ── */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="lg:sticky lg:top-20">
              <InquiryForm listing={listing} onSuccess={onSuccess} />

              {/* Agent card */}
              <div className="mt-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black font-black text-sm flex-shrink-0">
                  {listing.agent.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="text-white text-sm font-bold">{listing.agent}</p>
                  <p className="text-zinc-500 text-xs">MetroCribs Verified Agent</p>
                </div>
                <div className="ml-auto">
                  <span className="text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-1 rounded-full">Online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SEARCH BAR ───────────────────────────────────────────────────────────────
function SearchBar({ onSearch, onCodeMatch }) {
  const [q, setQ] = useState("");
  const [city, setCity] = useState("All Cities");
  const [budget, setBudget] = useState(0);
  const [beds, setBeds] = useState("Any Beds");
  const [codeHint, setCodeHint] = useState(null);
  const inputRef = useRef();

  const CODE_RE = /^[A-Z]{2,4}-\d{2,4}$/i;

  function handleQChange(v) {
    setQ(v);
    const trimmed = v.trim().toUpperCase();
    const match = LISTINGS.find(l => l.id === trimmed);
    if (match) setCodeHint(match);
    else setCodeHint(null);
  }

  function handleSearch() {
    const trimmed = q.trim().toUpperCase();
    const exact = LISTINGS.find(l => l.id === trimmed);
    if (exact) { onCodeMatch(exact); return; }
    onSearch({ q: q.trim(), city, budget, beds });
  }

  function handleKey(e) {
    if (e.key === "Enter") handleSearch();
  }

  return (
    <div className="w-full">
      {/* Main search row */}
      <div className="flex flex-col sm:flex-row gap-2 bg-zinc-900/80 border border-zinc-700 rounded-2xl p-2 backdrop-blur">
        <div className="flex-1 relative">
          <input
            ref={inputRef}
            value={q}
            onChange={e => handleQChange(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Search by area, building, or Listing Code (e.g. BGC-101)..."
            className="w-full bg-transparent text-white placeholder-zinc-500 text-sm px-4 py-3 outline-none"
          />
          {/* Code intercept hint */}
          {codeHint && (
            <div
              onClick={() => onCodeMatch(codeHint)}
              className="absolute left-0 right-0 top-full mt-2 bg-zinc-900 border border-amber-500/50 rounded-xl px-4 py-3 flex items-center gap-3 cursor-pointer hover:border-amber-400 transition-colors z-20 shadow-xl"
            >
              <span className="text-amber-400 font-mono font-bold text-sm">{codeHint.id}</span>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold truncate">{codeHint.building}</p>
                <p className="text-zinc-500 text-xs">{codeHint.city} · {formatPrice(codeHint.price)}/mo</p>
              </div>
              <span className="text-amber-400 text-xs font-bold whitespace-nowrap">Open Listing →</span>
            </div>
          )}
        </div>
        <button
          onClick={handleSearch}
          className="bg-amber-500 hover:bg-amber-400 text-black font-black px-8 py-3 rounded-xl text-sm transition-colors whitespace-nowrap"
        >
          Search
        </button>
      </div>

      {/* Filter row */}
      <div className="flex flex-wrap gap-2 mt-3">
        {[
          { label: "City", value: city, opts: CITIES, set: setCity },
        ].map(f => (
          <select
            key={f.label}
            value={f.value}
            onChange={e => f.set(e.target.value)}
            className="bg-zinc-900/70 border border-zinc-700 text-zinc-300 text-xs px-3 py-2 rounded-xl outline-none focus:border-amber-500 transition-colors cursor-pointer"
          >
            {f.opts.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        ))}
        <select
          value={budget}
          onChange={e => setBudget(Number(e.target.value))}
          className="bg-zinc-900/70 border border-zinc-700 text-zinc-300 text-xs px-3 py-2 rounded-xl outline-none focus:border-amber-500 transition-colors cursor-pointer"
        >
          {BUDGETS.map((b, i) => <option key={i} value={i}>{b.label}</option>)}
        </select>
        <select
          value={beds}
          onChange={e => setBeds(e.target.value)}
          className="bg-zinc-900/70 border border-zinc-700 text-zinc-300 text-xs px-3 py-2 rounded-xl outline-none focus:border-amber-500 transition-colors cursor-pointer"
        >
          {BEDS.map(b => <option key={b} value={b}>{b}</option>)}
        </select>

        {/* Quick code chips */}
        <div className="flex gap-1 ml-auto flex-wrap">
          {["BGC-101", "MAK-402", "QC-330"].map(code => (
            <button
              key={code}
              onClick={() => { setQ(code); const m = LISTINGS.find(l => l.id === code); if (m) onCodeMatch(m); }}
              className="font-mono text-xs bg-zinc-800 hover:bg-amber-500/20 hover:text-amber-400 border border-zinc-700 hover:border-amber-500/50 text-zinc-400 px-2.5 py-1.5 rounded-lg transition-all"
            >
              {code}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function MetroCribs() {
  const [view, setView] = useState("home"); // "home" | "detail"
  const [activeListing, setActiveListing] = useState(null);
  const [filters, setFilters] = useState(null);
  const [toast, setToast] = useState(null);
  const [payloadModal, setPayloadModal] = useState(null);
  const [activeCity, setActiveCity] = useState("All Cities");

  const filtered = LISTINGS.filter(l => {
    if (!filters) {
      if (activeCity !== "All Cities" && l.city !== activeCity) return false;
      return true;
    }
    const { q, city, budget, beds } = filters;
    if (city !== "All Cities" && l.city !== city) return false;
    const b = BUDGETS[budget];
    if (b.min && l.price < b.min) return false;
    if (b.max !== Infinity && l.price > b.max) return false;
    if (beds !== "Any Beds") {
      const bedNum = beds === "Studio" ? 0 : parseInt(beds);
      if (l.beds !== bedNum) return false;
    }
    if (q) {
      const qLow = q.toLowerCase();
      if (!l.building.toLowerCase().includes(qLow) &&
          !l.area.toLowerCase().includes(qLow) &&
          !l.city.toLowerCase().includes(qLow) &&
          !l.id.toLowerCase().includes(qLow)) return false;
    }
    return true;
  });

  function openDetail(listing) {
    setActiveListing(listing);
    setView("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleFormSuccess(msg, payload) {
    setToast(msg);
    setPayloadModal(payload);
  }

  if (view === "detail" && activeListing) {
    return (
      <>
        <DetailView
          listing={activeListing}
          onBack={() => setView("home")}
          onSuccess={handleFormSuccess}
        />
        {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
        {payloadModal && <PayloadModal payload={payloadModal} onClose={() => setPayloadModal(null)} />}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800;900&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        .font-display { font-family: 'Syne', sans-serif; }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .animate-slideUp { animation: slideUp 0.4s ease forwards; }
        .animate-fadeIn { animation: fadeIn 0.5s ease forwards; }
        .noise { background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E"); }
      `}</style>

      {/* ── NAV ── */}
      <nav className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur border-b border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-amber-500 rounded-lg flex items-center justify-center">
              <span className="text-black font-black text-xs">M</span>
            </div>
            <span className="font-display font-black text-white text-lg tracking-tight">MetroCribs</span>
            <span className="text-zinc-600 text-xs ml-1 hidden sm:block">Metro Manila's Premier Rental Directory</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1">
              {["BGC / Taguig", "Makati", "Pasig", "Quezon City"].map(c => (
                <button
                  key={c}
                  onClick={() => { setActiveCity(c); setFilters(null); }}
                  className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${activeCity === c ? "bg-amber-500/20 text-amber-400" : "text-zinc-500 hover:text-white"}`}
                >
                  {c.split(" /")[0]}
                </button>
              ))}
            </div>
            <button
              onClick={() => setActiveCity("All Cities")}
              className="text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-3 py-1.5 rounded-lg transition-colors"
            >
              All Listings
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden">
        {/* BG gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 noise" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-amber-500/8 rounded-full blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
          {/* Label */}
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs px-4 py-2 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            {LISTINGS.length} Active Listings · Metro Manila
          </div>

          <h1 className="font-display font-black text-4xl sm:text-6xl text-white leading-none tracking-tight mb-4">
            Find Your Next Home<br />
            <span className="text-amber-400">in Metro Manila</span>
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg max-w-xl mx-auto mb-10">
            Curated rentals in BGC, Makati, Pasig & Quezon City. Enter a listing code for instant access.
          </p>

          {/* Search */}
          <div className="relative max-w-3xl mx-auto text-left">
            <SearchBar
              onSearch={f => { setFilters(f); window.scrollTo({ top: 600, behavior: "smooth" }); }}
              onCodeMatch={openDetail}
            />
          </div>

          {/* Stats row */}
          <div className="flex justify-center gap-8 mt-10 text-center">
            {[["8+", "Active Listings"], ["4", "Prime Cities"], ["2hr", "Response Time"]].map(([n, l]) => (
              <div key={l}>
                <p className="font-display font-black text-2xl text-white">{n}</p>
                <p className="text-zinc-600 text-xs mt-0.5">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CITY TABS ── */}
      <div className="border-t border-b border-zinc-800 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex overflow-x-auto gap-1 py-2 scrollbar-hide">
            {CITIES.map(c => (
              <button
                key={c}
                onClick={() => { setActiveCity(c); setFilters(null); }}
                className={`flex-shrink-0 text-sm px-5 py-2.5 rounded-xl font-medium transition-all ${activeCity === c ? "bg-amber-500 text-black font-bold" : "text-zinc-400 hover:text-white hover:bg-zinc-800"}`}
              >
                {c}
                <span className={`ml-2 text-xs ${activeCity === c ? "text-black/70" : "text-zinc-600"}`}>
                  {c === "All Cities" ? LISTINGS.length : LISTINGS.filter(l => l.city === c).length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── GRID ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display font-black text-xl text-white">
              {filters ? "Search Results" : activeCity === "All Cities" ? "All Listings" : activeCity}
            </h2>
            <p className="text-zinc-500 text-sm mt-0.5">
              {filtered.length} {filtered.length === 1 ? "property" : "properties"} found
            </p>
          </div>
          {(filters || activeCity !== "All Cities") && (
            <button
              onClick={() => { setFilters(null); setActiveCity("All Cities"); }}
              className="text-xs text-zinc-500 hover:text-amber-400 border border-zinc-700 hover:border-amber-500/50 px-3 py-1.5 rounded-lg transition-all"
            >
              Clear filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🏙️</p>
            <h3 className="text-white font-bold text-lg">No listings match</h3>
            <p className="text-zinc-500 text-sm mt-2">Try adjusting your filters or search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map(l => (
              <PropertyCard key={l.id} listing={l} onSelect={openDetail} />
            ))}
          </div>
        )}
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-zinc-800 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-amber-500 rounded-md flex items-center justify-center">
              <span className="text-black font-black text-xs">M</span>
            </div>
            <span className="font-display font-black text-white">MetroCribs</span>
          </div>
          <p className="text-zinc-600 text-xs text-center">
            Lead data → GoHighLevel CRM · All inquiries logged with listing code & pipeline stage
          </p>
          <div className="flex gap-4 text-xs text-zinc-600">
            <span>BGC</span><span>·</span><span>Makati</span><span>·</span><span>Pasig</span><span>·</span><span>QC</span>
          </div>
        </div>
      </footer>

      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
      {payloadModal && <PayloadModal payload={payloadModal} onClose={() => setPayloadModal(null)} />}
    </div>
  );
}
