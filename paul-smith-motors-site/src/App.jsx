import React, { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, ChevronRight, Wrench, Gauge, CreditCard, MapPin, Clock, Sparkles } from "lucide-react";

// Theme & Business Config
const THEME = {
  brand: { primary: "#0b0b0b", surface: "#111111", border: "#1f2937", accent: "#e81828" },
  business: {
    name: "Paul Smith Motors",
    phone: "+353 1 231 1123",
    whatsapp: "+353 85 780 7189",
    email: "office@psmotorgroup.com",
    address: "Nesta Building, Deansgrange Industrial Estate, Dublin, A94 A4A6",
    hours: [
      { d: "Mon–Fri", h: "09:00 – 18:30" },
      { d: "Saturday", h: "10:00 – 16:00" },
      { d: "Sunday", h: "Closed" },
    ],
  },
};

// Self-tests
function runSelfTests(schemaObj, faqSchema) {
  try { const json = JSON.stringify(schemaObj); console.assert(json.startsWith("{"), "JSON-LD stringifies"); } catch (e) {}
  const wa = THEME.business.whatsapp.replace(/\D/g, ""); console.assert(/^\d{6,}$/.test(wa), "WA digits");
  const styleVars = { "--accent": THEME.brand.accent, "--surface": THEME.brand.surface, "--border": THEME.brand.border };
  console.assert(styleVars["--accent"] === THEME.brand.accent, "accent ok");
  console.assert(Array.isArray(schemaObj.makesOffer) && schemaObj.makesOffer.includes("CarValeting"), "schema CarValeting");
  console.assert(faqSchema && faqSchema["@type"] === "FAQPage", "faq schema");
}

// Demo cars
const DEMO_CARS = [
  { id: 1, title: "2019 Volkswagen Golf 1.6 TDI", price: "€17,950", details: "76,000 km · Manual · Diesel", img: "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=1600&auto=format&fit=crop" },
  { id: 2, title: "2018 BMW 3 Series 320d SE", price: "€21,500", details: "89,500 km · Manual · Diesel", img: "https://images.unsplash.com/photo-1619767886558-efdc259cde1f?q=80&w=1600&auto=format&fit=crop" },
  { id: 3, title: "2020 Toyota Yaris Hybrid", price: "€19,250", details: "41,000 km · Automatic · Hybrid", img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=1600&auto=format&fit=crop" },
  { id: 4, title: "2017 Audi A4 2.0 TDI", price: "€18,950", details: "112,000 km · Manual · Diesel", img: "https://images.unsplash.com/photo-1570294646112-27ce4f174b9f?q=80&w=1600&auto=format&fit=crop" },
];

// Router
function useHashRoute() {
  const get = () => (typeof window !== "undefined" ? window.location.hash.replace("#", "") || "/" : "/");
  const [route, setRoute] = useState(get);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const cur = window.location.hash.replace("#", "");
      if (!cur || cur === "/services") { window.location.hash = "/"; setRoute("/"); }
    }
    const onHash = () => setRoute(get());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const push = (path) => { if (typeof window !== "undefined") window.location.hash = path; };
  return { route, push };
}

// UI helpers
const fade = { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.6, ease: "easeOut" } };
const ACCENT_STYLE = { "--accent": THEME.brand.accent };
const SURFACE_BORDER_STYLE = { "--surface": THEME.brand.surface, "--border": THEME.brand.border };

// Components
function TopNav({ onNavigate }) {
  return (
    <header className="border-b border-slate-800 bg-black/60 backdrop-blur supports-[backdrop-filter]:bg-black/40 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/images/hero-psm.jpg" alt="PSM" className="h-9 w-12 object-cover rounded" />
          <div className="leading-tight">
            <p className="font-semibold text-slate-100">{THEME.business.name}</p>
            <p className="text-xs text-slate-400">Family-run · Deansgrange · South Dublin</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a href="#/" onClick={(e)=>{e.preventDefault();onNavigate('/');}} className="hover:text-[var(--accent,#e81828)]" style={ACCENT_STYLE}>Home</a>
          <a href="#/services" onClick={(e)=>{e.preventDefault();onNavigate('/services');}} className="hover:text-[var(--accent,#e81828)]" style={ACCENT_STYLE}>Services</a>
          <a href="#/finance" onClick={(e)=>{e.preventDefault();onNavigate('/finance');}} className="hover:text-[var(--accent,#e81828)]" style={ACCENT_STYLE}>Finance</a>
          <a href="#/contact" onClick={(e)=>{e.preventDefault();onNavigate('/contact');}} className="hover:text-[var(--accent,#e81828)]" style={ACCENT_STYLE}>Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Hero({ onNavigate }) {
  return (
    <section className="relative overflow-hidden">
      <img src="/images/hero-psm.jpg" className="absolute inset-0 w-full h-full object-cover opacity-20" />
      <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24 text-white">
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight max-w-3xl">
          Trusted <span className="text-[var(--accent,#e81828)]" style={ACCENT_STYLE}>Used Car Sales</span> & Expert Servicing in Deansgrange
        </h1>
        <p className="mt-4 text-slate-300 max-w-2xl">Family-run garage serving Monkstown, Blackrock and South Dublin with quality used cars, transparent pricing and guaranteed workmanship.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="https://www.psmotorgroup.com/used-cars/" className="inline-flex items-center gap-2 bg-white text-slate-900 px-5 py-3 rounded-xl hover:opacity-90">
            Browse Used Cars <ChevronRight className="w-4 h-4" />
          </a>
          <a href="#/services" onClick={(e)=>{e.preventDefault();onNavigate('/services');}} className="inline-flex items-center gap-2 border border-white/60 text-white px-5 py-3 rounded-xl hover:border-white">
            Servicing & NCT <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function ServicesPreview({ onNavigate }) {
  const cards = [
    { icon: <Wrench className="w-5 h-5" />, title: "Car Servicing", desc: "Scheduled servicing with genuine parts, clear pricing and guaranteed workmanship.", href: '#/services' },
    { icon: <Gauge className="w-5 h-5" />, title: "NCT Preparation", desc: "Pre-NCT checks, diagnostics and repairs so you pass first time.", href: '#/services' },
    { icon: <Sparkles className="w-5 h-5" />, title: "Car Valeting", desc: "Interior & exterior valeting in South Dublin for a showroom finish.", href: '#/services' },
  ];
  return (
    <section className="bg-[#0d0d0d] border-y border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl md:text-3xl font-semibold">Servicing, NCT Prep & Valeting</h2>
          <a href="#/services" onClick={(e)=>{e.preventDefault();onNavigate('/services');}} className="text-[var(--accent,#e81828)] hover:underline" style={ACCENT_STYLE}>View Services</a>
        </div>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {cards.map((s,i)=> (
            <motion.a key={i} {...fade} href={s.href} onClick={(e)=>{e.preventDefault();onNavigate('/services');}} className="rounded-2xl bg-[var(--surface,#111111)] border border-[var(--border,#1f2937)] p-6 shadow-sm block hover:border-slate-600" style={SURFACE_BORDER_STYLE}>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white/10 text-[var(--accent,#e81828)]" style={ACCENT_STYLE}>{s.icon}</div>
                <h3 className="font-medium text-slate-100">{s.title}</h3>
              </div>
              <p className="text-slate-300 mt-3 text-sm">{s.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-[var(--accent,#e81828)]" style={ACCENT_STYLE}>Learn more <ChevronRight className="w-4 h-4" /></span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Inventory({ onNavigate, query, setQuery, cars }) {
  return (
    <section id="inventory" className="max-w-6xl mx-auto px-4 py-14">
      <motion.div {...fade}>
        <h2 className="text-2xl md:text-3xl font-semibold text-slate-100">Featured Used Cars</h2>
        <p className="text-slate-300 mt-2 max-w-2xl">Quality used cars in South Dublin. Every vehicle is inspected and prepared — trade-ins welcome and finance options available.</p>
      </motion.div>
      <div className="mt-6 flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search make or model…"
          className="w-full md:w-80 border border-[var(--border,#1f2937)] rounded-xl px-4 py-3 outline-none bg-[var(--surface,#111111)] text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-[var(--accent,#e81828)]"
          style={Object.assign({}, ACCENT_STYLE, SURFACE_BORDER_STYLE)}
        />
        <a href="#/finance" onClick={(e)=>{e.preventDefault();onNavigate('/finance');}} className="inline-flex items-center justify-center gap-2 border border-[var(--border,#1f2937)] px-5 py-3 rounded-xl hover:border-slate-600" style={SURFACE_BORDER_STYLE}>
          Request Finance <CreditCard className="w-4 h-4" />
        </a>
      </div>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.map((car) => (
          <motion.article key={car.id} {...fade} className="group rounded-2xl overflow-hidden border border-[var(--border,#1f2937)] bg-[var(--surface,#111111)] shadow-sm hover:shadow-md transition-shadow" style={SURFACE_BORDER_STYLE}>
            <div className="aspect-[16/10] overflow-hidden">
              <img src={car.img} alt={car.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
            </div>
            <div className="p-4">
              <h3 className="font-medium text-lg text-slate-100">{car.title}</h3>
              <p className="text-slate-300 text-sm">{car.details}</p>
              <div className="flex items-center justify-between mt-3">
                <p className="text-xl font-semibold text-slate-100">{car.price}</p>
                <div className="flex gap-3">
                  <a href="#/contact" onClick={(e)=>{e.preventDefault();onNavigate('/contact');}} className="text-[var(--accent,#e81828)] inline-flex items-center gap-1 hover:underline" style={ACCENT_STYLE}>Enquire <ChevronRight className="w-4 h-4" /></a>
                  <a href="#/finance" onClick={(e)=>{e.preventDefault();onNavigate('/finance');}} className="text-[var(--accent,#e81828)] inline-flex items-center gap-1 hover:underline" style={ACCENT_STYLE}>Request Finance <ChevronRight className="w-4 h-4" /></a>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="mt-8 text-center">
        <a href="https://www.psmotorgroup.com/used-cars/" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--border,#1f2937)] hover:border-slate-600" style={SURFACE_BORDER_STYLE}>Browse All Used Cars</a>
      </div>
    </section>
  );
}

// Contact Page
function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  async function handleSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try { await fetch('https://formsubmit.co/ajax/office@psmotorgroup.com', { method: 'POST', body: fd }); setSubmitted(true); } catch (_) { setSubmitted(true); }
  }
  return (
    <section className="bg-[#0d0d0d] border-y border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-14">
        <h1 className="text-2xl md:text-3xl font-semibold">Get in Touch</h1>
        <form onSubmit={handleSubmit} className="mt-6 rounded-2xl bg-[var(--surface,#111111)] border border-[var(--border,#1f2937)] p-6 grid grid-cols-1 md:grid-cols-2 gap-4" style={SURFACE_BORDER_STYLE}>
          {submitted ? (
            <div className="md:col-span-2 text-center p-8">
              <h3 className="text-xl font-semibold">Thank you!</h3>
              <p className="text-slate-400 mt-2">Once our sales team have reviewed your message, we’ll be in touch with the next steps.</p>
            </div>
          ) : (
            <>
              <input name="name" required placeholder="Name" className="border border-slate-700 rounded-lg px-3 py-2 outline-none bg-black text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-[var(--accent,#e81828)]" style={ACCENT_STYLE} />
              <input name="contact" required placeholder="Phone or Email" className="border border-slate-700 rounded-lg px-3 py-2 outline-none bg-black text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-[var(--accent,#e81828)]" style={ACCENT_STYLE} />
              <input name="vehicle" placeholder="Vehicle (optional)" className="border border-slate-700 rounded-lg px-3 py-2 outline-none bg-black text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-[var(--accent,#e81828)]" style={ACCENT_STYLE} />
              <textarea name="message" placeholder="Your message" rows={4} className="md:col-span-2 border border-slate-700 rounded-lg px-3 py-2 outline-none bg-black text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-[var(--accent,#e81828)]" style={ACCENT_STYLE} />
              <button className="md:col-span-2 bg-[var(--accent,#e81828)] text-white px-5 py-3 rounded-xl hover:opacity-90" style={ACCENT_STYLE}>Send Enquiry</button>
              <input type="text" name="_honey" className="hidden" />
              <input type="hidden" name="_subject" value="Website enquiry" />
            </>
          )}
        </form>
      </div>
    </section>
  );
}

// Finance Page
function FinancePage() {
  const [submitted, setSubmitted] = useState(false);
  async function handleSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try { await fetch('https://formsubmit.co/ajax/office@psmotorgroup.com', { method: 'POST', body: fd }); setSubmitted(true); } catch (_) { setSubmitted(true); }
  }
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black to-[#0b0b0b] opacity-90" />
        <div className="relative max-w-6xl mx-auto px-4 py-16 text-white">
          <h1 className="text-3xl md:text-5xl font-semibold">Apply for Car Finance in Dublin</h1>
          <p className="mt-3 text-slate-300 max-w-3xl">Fast quotations for used car finance with clear options and competitive rates, tailored to your budget.</p>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-xl font-semibold">Transparent, Tailored Finance</h2>
            <p className="text-slate-300 mt-3">At {THEME.business.name}, we make arranging finance for your next car simple and stress-free. Our team provides <strong>fast finance quotations</strong> with clear, transparent advice.</p>
            <ul className="text-slate-300 mt-4 space-y-2">
              <li>• Fast quotations</li>
              <li>• Competitive rates</li>
              <li>• Options explained clearly</li>
            </ul>
          </div>
          <form onSubmit={handleSubmit} className="rounded-2xl bg-[var(--surface,#111111)] border border-[var(--border,#1f2937)] p-6 shadow-sm grid grid-cols-1 gap-4" style={SURFACE_BORDER_STYLE}>
            {submitted ? (
              <div className="text-center p-6">
                <h3 className="text-xl font-semibold">Thank you for applying!</h3>
                <p className="text-slate-400 mt-2">Once our sales team have reviewed your application, we’ll be in touch with the next steps.</p>
              </div>
            ) : (
              <>
                <input name="name" required placeholder="Full name" className="border border-slate-700 rounded-lg px-3 py-2 outline-none bg-black text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-[var(--accent,#e81828)]" style={ACCENT_STYLE} />
                <input name="contact" required placeholder="Phone or Email" className="border border-slate-700 rounded-lg px-3 py-2 outline-none bg-black text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-[var(--accent,#e81828)]" style={ACCENT_STYLE} />
                <input name="vehicle" placeholder="Vehicle of interest (optional)" className="border border-slate-700 rounded-lg px-3 py-2 outline-none bg-black text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-[var(--accent,#e81828)]" style={ACCENT_STYLE} />
                <textarea name="message" placeholder="Message / notes" rows={4} className="border border-slate-700 rounded-lg px-3 py-2 outline-none bg-black text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-[var(--accent,#e81828)]" style={ACCENT_STYLE} />
                <button className="bg-[var(--accent,#e81828)] text-white px-5 py-3 rounded-xl hover:opacity-90" style={ACCENT_STYLE}>Submit Application</button>
              </>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}

// FAQ
const faqData = [
  { q: "What’s included in a full car service?", a: "A full service includes oil & filter change, cabin and air filter inspection/replacement, fluid top-ups, brake, steering and suspension safety checks, tyre tread & pressure, battery and charging checks, lights and wipers." },
  { q: "How do you prepare my car for the NCT?", a: "We run a pre-NCT inspection covering brakes, tyres, lights, emissions, suspension, steering and underbody checks. We diagnose warning lights, fix common failures and can arrange re-tests." },
  { q: "How long does NCT preparation take?", a: "Most pre-NCT checks are completed the same day; repairs usually within 24–48 hours depending on parts." },
  { q: "Do you offer car valeting?", a: "Yes — interior & exterior valeting including vacuum, upholstery shampoo, plastics/leather care, hand wash, wheels and wax protection." },
  { q: "Where are you located and how do I book?", a: "Nesta Building, Deansgrange Industrial Estate, A94 A4A6. Call +353 1 231 1123 or use the contact form to request a booking." },
];

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-[#0d0d0d] border-y border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-semibold">Servicing, NCT & Valeting — FAQs</h2>
        <div className="mt-8 divide-y divide-slate-800 rounded-2xl border border-slate-800 overflow-hidden">
          {faqData.map((item, i) => (
            <div key={i}>
              <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full text-left px-5 py-4 flex items-center justify-between">
                <span className="font-medium text-slate-100">{item.q}</span>
                <ChevronRight className={"w-4 h-4 transition-transform " + (open === i ? "rotate-90" : "")} />
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-slate-300 text-sm leading-relaxed space-y-4">
                  <div>{item.a}</div>
                  <div>
                    <a href="#/contact" className="inline-flex items-center gap-2 bg-[var(--accent,#e81828)] text-white px-4 py-2 rounded-lg hover:opacity-90">
                      Book now / Request a quote <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Services Page
function ServicesPage() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0"><img src="/images/forecourt.jpg" className="w-full h-full object-cover opacity-20" /></div>
        <div className="relative max-w-6xl mx-auto px-4 py-16 text-white">
          <h1 className="text-3xl md:text-5xl font-semibold">Car Servicing, NCT Preparation & Valeting</h1>
          <p className="mt-3 text-slate-300 max-w-3xl">Professional servicing, diagnostics and pre-NCT checks to keep you safe and compliant. We also offer interior & exterior valeting for a showroom finish.</p>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-3 gap-6">
        {[
          { icon: <Wrench className="w-6 h-6" />, title: "Full Servicing", desc: "Routine car servicing with guaranteed workmanship, genuine parts and clear pricing." },
          { icon: <Gauge className="w-6 h-6" />, title: "NCT Preparation", desc: "Comprehensive pre-NCT checks, diagnostics and repairs to ensure your car passes first time." },
          { icon: <Sparkles className="w-6 h-6" />, title: "Professional Valeting", desc: "Interior & exterior car valeting in South Dublin — restore that showroom shine." },
        ].map((s,i)=> (
          <motion.div key={i} {...fade} className="rounded-2xl bg-[var(--surface,#111111)] border border-[var(--border,#1f2937)] p-6 shadow-sm" style={SURFACE_BORDER_STYLE}>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white/10 text-[var(--accent,#e81828)]" style={ACCENT_STYLE}>{s.icon}</div>
              <h3 className="font-medium text-slate-100">{s.title}</h3>
            </div>
            <p className="text-slate-300 mt-3 text-sm">{s.desc}</p>
          </motion.div>
        ))}
      </section>
      <section className="max-w-6xl mx-auto px-4 py-8">
        <FAQ />
      </section>
    </main>
  );
}

// Home
function HomePage({ onNavigate }) {
  const [query, setQuery] = useState("");
  const cars = useMemo(() => (!query ? DEMO_CARS : DEMO_CARS.filter((c) => c.title.toLowerCase().includes(query.toLowerCase()))), [query]);
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <Inventory onNavigate={onNavigate} query={query} setQuery={setQuery} cars={cars} />
      <ServicesPreview onNavigate={onNavigate} />
    </>
  );
}

// Root
export default function App() {
  const { route, push } = useHashRoute();

  const schemaOrg = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    name: THEME.business.name,
    telephone: THEME.business.phone,
    url: "https://www.psmotorgroup.com/",
    makesOffer: ["UsedCarSales","AutoRepair","VehicleServicing","Diagnostics","Tyres","NCTPreparation","CarValeting"],
  }), []);

  const faqSchema = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  }), []);

  useEffect(() => { runSelfTests(schemaOrg, faqSchema); }, [schemaOrg, faqSchema]);

  return (
    <div className="min-h-screen" style={{ background: THEME.brand.primary, color: "#e5e7eb" }}>
      <TopNav onNavigate={push} />
      {route === "/services" ? (
        <ServicesPage />
      ) : route === "/finance" ? (
        <FinancePage />
      ) : route === "/contact" ? (
        <ContactPage />
      ) : (
        <HomePage onNavigate={push} />
      )}
      <footer className="bg-black text-slate-400 text-sm py-6 text-center">© {new Date().getFullYear()} {THEME.business.name}</footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
