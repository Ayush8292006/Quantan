/* ==========================================================
   data.js — content that the client can edit
   NOTE FOR CLIENT: figures marked (verify) were placeholders in the
   original build — replace with confirmed production numbers.
   ========================================================== */
export const QUANTAN = {
  products: {
    spark: {
      id: "spark", name: "Quantan Spark", short: "Spark", badge: "Fastest ROI", price: "₹1,39,999", priceNum: 139999, emi: "₹5,499/mo",
      tagline: "The high-speed monochrome workhorse.",
      desc: "Built for campus xerox points, coaching hubs and court complexes, where black & white pages are over 90% of the volume.",
      specs: [["Print engine", "Industrial mono laser"], ["Speed", "38 PPM"], ["Paper capacity", "800 sheets"], ["Display", "10.1″ rugged touch + QR"], ["Print cost", "₹0.48 / page"], ["Warranty", "1 year on-site"]],
      features: ["Auto-duplex double-sided printing", "Dynamic UPI payment with soundbox prompt", "Paper-out & toner-low WhatsApp alerts", "Tamper-proof powder-coated steel chassis"],
    },
    pro: {
      id: "pro", name: "Quantan Pro", short: "Pro", badge: "Most popular", price: "₹1,79,999", priceNum: 179999, emi: "₹6,999/mo",
      tagline: "The flagship colour & mono all-in-one.",
      desc: "The self-service printing ATM for lab reports, thesis, certificates, photos and IDs, with laser sharpness and zero staff intervention.",
      specs: [["Print engine", "Micro-laser colour + mono"], ["Speed", "40 PPM mono / 28 colour"], ["Paper capacity", "1,300 sheets, dual tray"], ["Display", "12.5″ anti-glare glass"], ["Print cost", "₹0.52 B/W · ₹0.87 colour"], ["Warranty", "1 year + express parts"]],
      features: ["Full CMYK photo-grade colour printing", "PDF, Word, Excel, PPT, JPG & PNG support", "Real-time cloud telemetry & revenue tracking", "Day / night dynamic pricing engine"],
    },
    ultra: {
      id: "ultra", name: "Quantan Ultra", short: "Ultra", badge: "Enterprise", price: "₹2,49,999", priceNum: 249999, emi: "₹9,899/mo",
      tagline: "Dual-engine, built for 2,000+ prints a day.",
      desc: "Two independent engines so mono runs never queue behind colour batches. Made for mega-campuses, large institutes and government offices.",
      specs: [["Print engine", "Dual parallel engines"], ["Speed", "55 PPM aggregate"], ["Paper capacity", "2,500 sheets"], ["Display", "15.6″ full HD touch"], ["Print cost", "₹0.42 B/W · ₹0.78 colour"], ["Warranty", "2 years platinum SLA"]],
      features: ["Automatic load-balancing between engines", "Refills only once every 10–14 days", "AI jam-prediction with automatic bypass", "CCTV mount, battery backup & custom wrap included"],
    },
  },

  locations: [
    { city: "Pune", name: "COEP Technological University", type: "University campus", model: "Quantan Pro", status: "Open 24/7" },
    { city: "Pune", name: "MIT World Peace University", type: "Engineering college", model: "Quantan Pro", status: "Open 24/7" },
    { city: "Pune", name: "Symbiosis Institute of Technology", type: "Hostel lobby", model: "Quantan Pro", status: "Open 24/7" },
    { city: "Pune", name: "Wankhede Digital Print Hub", type: "Partner print store", model: "Quantan Ultra", status: "8 AM – 11 PM" },
    { city: "Mumbai", name: "IIT Bombay Campus Centre", type: "Institute of technology", model: "Quantan Ultra", status: "Open 24/7" },
    { city: "Mumbai", name: "NMIMS / Mithibai College Hub", type: "Management campus", model: "Quantan Pro", status: "Open 24/7" },
    { city: "Bengaluru", name: "PES University Tech Tower", type: "University campus", model: "Quantan Ultra", status: "Open 24/7" },
    { city: "Bengaluru", name: "Koramangala 4th Block Co-working", type: "Co-working space", model: "Quantan Pro", status: "Open 24/7" },
    { city: "Delhi NCR", name: "Delhi University North Campus", type: "Central university", model: "Quantan Pro", status: "Open 24/7" },
    { city: "Hyderabad", name: "IIIT Hyderabad Nilgiri Building", type: "Research institute", model: "Quantan Pro", status: "Open 24/7" },
    { city: "Ahmedabad", name: "CEPT University Design Courtyard", type: "Architecture & design", model: "Quantan Pro", status: "Open 24/7" },
  ],

  // Prints-per-month cost model used by the ROI calculator (₹ per page)
  machines: {
    spark: { price: 139999, bw: 0.61, color: 0 },
    pro: { price: 179999, bw: 0.62, color: 0.95 },
    ultra: { price: 249999, bw: 0.58, color: 0.88 },
  },
};

export const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
