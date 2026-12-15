/**
 * QUANTAN PRODUCT MODELS CONFIGURATION
 * Spark (B&W), Pro (Colour - Most Popular), Ultra (Colour Dual-Engine)
 * NOTE FOR CLIENT: Please review and adjust machine hardware pricing and platform fees.
 */

export const PRODUCTS = [
  {
    id: "spark",
    name: "Quantan Spark",
    badge: "Fastest ROI",
    tagline: "Dedicated High-Speed Monochrome Workhorse",
    description: "Built specifically for high-volume campus xerox points, coaching hubs, and law courts where black & white prints account for 90%+ of total document volume.",
    image: "/assets/images/kiosk-spark.webp",
    colorAccent: "#22C3EE",
    price: 139999,
    priceFormatted: "₹1,39,999",
    originalPrice: "₹1,59,999",
    emiStartsAt: "₹5,499/mo",
    estMonthlyNetProfit: "₹28,000 - ₹45,000",
    estPaybackMonths: "3.5 - 5 Months",
    printEngine: "Industrial Monochrome Laser",
    speedPpm: "38 PPM",
    speedRating: "Super Fast (1.6s per sheet)",
    paperCapacity: "800 Sheets (Standard Tray)",
    colorCapability: "Monochrome (Black & White)",
    touchScreen: "10.1\" Rugged Industrial Touch + QR Display",
    printCostBw: "₹0.48 / page",
    printCostColor: "N/A",
    platformFee: "Zero Monthly Software Fee (Year 1) / ₹999 after",
    operatingCost: "₹0.61 - ₹0.63 per print (incl. paper + toner)",
    connectivity: "4G LTE Dual-SIM + Wi-Fi + Gigabit LAN",
    powerStandby: "10W Standby / 75W Active",
    warranty: "1 Year Comprehensive On-site + Lifetime Cloud Access",
    idealFor: "Hostels, Engineering Departments, Cyber Cafes, Court Complexes",
    features: [
      "Auto-duplex (double-sided) printing",
      "Dynamic UPI payment with soundbox audio prompt",
      "Instant paper-out & toner-low WhatsApp alerts",
      "Tamper-proof powder-coated cold-rolled steel chassis",
      "Encrypted automatic file wipe within 10 minutes",
      "Cloud management dashboard with daily revenue settlement"
    ]
  },
  {
    id: "pro",
    name: "Quantan Pro",
    badge: "MOST POPULAR",
    isPopular: true,
    tagline: "Vibrant Color & Monochrome All-in-One Flagship",
    description: "The gold standard self-service printing ATM. Handles lab reports, thesis bindings, certificates, photo prints, and government IDs with laser sharpness.",
    image: "/assets/images/kiosk-pro.webp",
    colorAccent: "#FF2E8A",
    price: 179999,
    priceFormatted: "₹1,79,999",
    originalPrice: "₹2,09,999",
    emiStartsAt: "₹6,999/mo",
    estMonthlyNetProfit: "₹45,000 - ₹75,000",
    estPaybackMonths: "3 - 4.5 Months",
    printEngine: "Precision Micro-Laser Color & Mono Engine",
    speedPpm: "40 PPM Mono / 28 PPM Color",
    speedRating: "Ultra Fast (Instant Wake)",
    paperCapacity: "1,300 Sheets (Dual Cassette Tray)",
    colorCapability: "Vibrant CMYK Laser Color + Crisp B&W",
    touchScreen: "12.5\" HD Anti-Glare Gorilla Glass Touchscreen",
    printCostBw: "₹0.52 / page",
    printCostColor: "₹0.87 / page",
    platformFee: "Zero Monthly Software Fee (Year 1) / ₹1,299 after",
    operatingCost: "₹0.62 B/W, ₹1.10 Color (paper + ink)",
    connectivity: "5G / 4G LTE Auto-Failover + Wi-Fi 6 + Ethernet",
    powerStandby: "12W Standby / 85W Active",
    warranty: "1 Year Comprehensive On-site + Express Parts Replacement",
    idealFor: "Universities, Central Libraries, Tech Parks, Metro Stations, Print Shops",
    features: [
      "Dual-cassette paper tray (up to 1,300 sheets without reload)",
      "Full CMYK photo-grade color printing with auto-calibration",
      "Real-time remote cloud telemetry & revenue tracking",
      "Multi-format support: PDF, Word, Excel, PPT, JPG, PNG",
      "Dynamic pricing engine (set different rates for day & night)",
      "Zero staff intervention — self-clearing paper feed mechanics"
    ]
  },
  {
    id: "ultra",
    name: "Quantan Ultra",
    badge: "Enterprise Heavy-Duty",
    tagline: "Dual-Engine Heavyweight for 2,000+ Prints/Day",
    description: "Engineered for maximum peak concurrency. Dual independent print engines ensure that monochrome print runs never queue behind heavy color document batches.",
    image: "/assets/images/kiosk-ultra.webp",
    colorAccent: "#7C3AED",
    price: 249999,
    priceFormatted: "₹2,49,999",
    originalPrice: "₹2,89,999",
    emiStartsAt: "₹9,899/mo",
    estMonthlyNetProfit: "₹80,000 - ₹1,40,000",
    estPaybackMonths: "2.8 - 4 Months",
    printEngine: "Dual Parallel Industrial Printing Engines",
    speedPpm: "55 PPM Aggregate",
    speedRating: "Enterprise Concurrency (Zero Wait)",
    paperCapacity: "2,500 Sheets (High Capacity Feeder)",
    colorCapability: "Industrial CMYK + High-Speed Mono",
    touchScreen: "15.6\" Full HD Touch + Front Telemetry Display",
    printCostBw: "₹0.42 / page",
    printCostColor: "₹0.78 / page",
    platformFee: "Enterprise Priority Cloud SLA Included",
    operatingCost: "₹0.58 B/W, ₹0.98 Color",
    connectivity: "Dual Independent SIM Modems + Wi-Fi 6E + Fiber Ready",
    powerStandby: "15W Standby / 110W Active",
    warranty: "2 Years Comprehensive Platinum SLA with 4-hr technician visit",
    idealFor: "Mega Campuses (10k+ students), Large Coaching Institutes, Secretariat & RTOs",
    features: [
      "Dual print engine with automatic load balancing",
      "Giant 2,500 sheets paper capacity — refills just once every 10-14 days",
      "AI jam-prediction sensors with automatic bypass",
      "Dedicated CCTV integration mount + emergency battery backup",
      "Custom branding & vinyl wrap package included free",
      "Dedicated account manager & priority phone technician dispatch"
    ]
  }
];

export const COLOR_SWATCHES = [
  { name: "Quantan Glacier White", hex: "#FFFFFF", border: "#0A0A0A" },
  { name: "Stealth Matte Obsidian", hex: "#1A1A1A", border: "#333333" },
  { name: "Campus Cyber Blue", hex: "#0284C7", border: "#0369A1" },
  { name: "Vibrant Sunset Orange", hex: "#FF8A00", border: "#EA580C" }
];

export const TRUST_BADGES = [
  { title: "Free Pan-India Delivery", desc: "Doorstep delivery to any pincode across India" },
  { title: "Zero Setup Cost", desc: "Comes fully assembled — simply unbox & plug into 230V socket" },
  { title: "Plug & Start in 5 Min", desc: "Pre-configured SIM & software: start printing instantly" },
  { title: "24/7 Remote Monitoring", desc: "Cloud telemetry tracks ink, paper, voltage, and network" },
  { title: "Lifetime Cloud Software", desc: "Regular OTA updates with new features and payment methods" },
  { title: "100% Revenue to Partner", desc: "Zero commission on your print income — you keep all profit" }
];
