/**
 * STATS CONFIGURATION (Single source of truth)
 * NOTE FOR CLIENT: Please replace the placeholder values below with your verified production data.
 */

export const STATS = {
  // Hero strip stats
  kiosksLive: {
    value: 120,
    prefix: "",
    suffix: "+",
    label: "Kiosks Live",
    isPlaceholder: true, // CLIENT: Verify actual live kiosk count
  },
  cities: {
    value: 18,
    prefix: "",
    suffix: "+",
    label: "Cities Covered",
    isPlaceholder: true, // CLIENT: Verify live cities
  },
  pagesPrinted: {
    value: 850000,
    prefix: "",
    suffix: "+",
    label: "Pages Printed",
    formattedDisplay: "850K+",
    isPlaceholder: true, // CLIENT: Verify cumulative prints
  },
  partners: {
    value: 95,
    prefix: "",
    suffix: "+",
    label: "Kiosk Partners",
    isPlaceholder: true, // CLIENT: Verify active partner count
  },

  // Power section detailed metrics
  metrics: [
    {
      id: "pages",
      value: 850000,
      suffix: "+",
      label: "Documents Printed",
      subtext: "Across engineering colleges, hostels, & shops",
      isPlaceholder: true,
    },
    {
      id: "uptime",
      value: 99.9,
      suffix: "%",
      decimals: 1,
      label: "Average System Uptime",
      subtext: "Industrial cloud monitoring & auto-failover",
      isPlaceholder: false,
    },
    {
      id: "speed",
      value: 45,
      prefix: "<",
      suffix: "s",
      label: "Average Print Time",
      subtext: "From phone scan to printed sheet in hand",
      isPlaceholder: false,
    },
    {
      id: "speed_ppm",
      value: 40,
      suffix: " PPM",
      label: "Printing Speed",
      subtext: "High-speed laser engine for instant rush hour",
      isPlaceholder: false,
    },
    {
      id: "satisfaction",
      value: 99.4,
      suffix: "%",
      decimals: 1,
      label: "User Satisfaction",
      subtext: "Zero queues and 100% private file handling",
      isPlaceholder: true,
    },
    {
      id: "power",
      value: 12,
      suffix: "W",
      label: "Standby Power Draw",
      subtext: "85W active print — ultra low power footprint",
      isPlaceholder: false,
    }
  ],

  // Marquee announcement ribbon items
  marqueeRibbon: [
    "⚡ QR Code Instant Upload",
    "💳 100% UPI & Netbanking Payments",
    "🔒 Auto-Delete Files in 10 Minutes",
    "🕒 24/7 Unattended Self-Service",
    "🚚 Free Pan-India Delivery & Setup",
    "📄 Up to 1,300 Sheets Paper Tray",
    "💼 Keep 100% of Print Revenue for Partners",
    "🇮🇳 Made in India by Quantan Innovations"
  ]
};
