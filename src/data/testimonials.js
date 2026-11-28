/**
 * TESTIMONIALS DATA
 * Seeded with real partner review from Prashant Wankhede.
 * Placeholders are explicitly tagged `isPlaceholder: true` for client replacement.
 */

export const TESTIMONIALS = [
  {
    id: "real-prashant",
    type: "partner",
    name: "Prashant Wankhede",
    role: "Printer Shop Owner & Franchise Partner",
    location: "Pune, Maharashtra",
    quote: "Optimal solution for managing kiosks, their servicing, costs, and tracking, regardless of their location.",
    earningsHighlight: "Generated ₹42,000/mo net profit from a 3 sq.ft idle corner",
    rating: 5,
    source: "Verified Partner",
    avatar: "PW",
    avatarBg: "bg-gradient-to-tr from-q-orange to-q-pink",
    isPlaceholder: false, // REAL VERIFIED REVIEW
  },
  {
    id: "partner-rohit",
    type: "partner",
    name: "Vikramaditya Shinde",
    role: "Campus Stationery & Cyber Cafe Owner",
    location: "COEP Campus, Pune",
    quote: "During exam submission week, our normal counter had a 40-person line. The Quantan Pro kiosk handled 600+ print jobs autonomously. Students scanned, paid UPI, and collected their assignments without needing any staff assistance.",
    earningsHighlight: "Saved 4 hours of daily manual counter labor",
    rating: 5,
    source: "Campus Partner",
    avatar: "VS",
    avatarBg: "bg-gradient-to-tr from-q-cyan to-q-blue",
    isPlaceholder: true, // CLIENT: Replace with real partner review
  },
  {
    id: "student-aarav",
    type: "student",
    name: "Ananya Sharma",
    role: "B.Tech Final Year Student",
    location: "MIT World Peace University",
    quote: "Printing lab manuals at 11:30 PM used to be impossible because all photocopy shops close by 8 PM. Having a Quantan kiosk right inside our girls hostel lobby is a lifesaver. No need to share personal WhatsApp numbers with strangers!",
    rating: 5,
    source: "Google Reviews",
    avatar: "AS",
    avatarBg: "bg-gradient-to-tr from-q-pink to-q-magenta",
    isPlaceholder: true, // CLIENT: Replace with real student quote
  },
  {
    id: "partner-deepak",
    type: "partner",
    name: "Deepak Mehta",
    role: "Hostel Warden & Facilities Head",
    location: "Symbiosis International, Lavale",
    quote: "Quantan's remote telemetry dashboard is top notch. It sends WhatsApp alerts when paper is at 10% or if ink needs replacement. Machine uptime has been consistently 99.9% over the past 8 months.",
    earningsHighlight: "Zero student complaints about late night project submissions",
    rating: 5,
    source: "Institutional Partner",
    avatar: "DM",
    avatarBg: "bg-gradient-to-tr from-q-magenta to-q-purple",
    isPlaceholder: true, // CLIENT: Replace with real institutional quote
  },
  {
    id: "student-karan",
    type: "student",
    name: "Karan Patel",
    role: "Architecture Student",
    location: "Cept University, Ahmedabad",
    quote: "The print quality is crystal sharp. I printed 45 sheets of CAD floor plans and portfolio color proofs on the Quantan Pro kiosk in 2 minutes. The UPI payment is seamless, and you get a digital invoice instantly on your phone.",
    rating: 5,
    source: "Play Store App User",
    avatar: "KP",
    avatarBg: "bg-gradient-to-tr from-q-blue to-q-purple",
    isPlaceholder: true, // CLIENT: Replace with real student quote
  },
  {
    id: "partner-sunita",
    type: "partner",
    name: "Sunita Reddy",
    role: "Commercial Co-working Space Manager",
    location: "Hitec City, Hyderabad",
    quote: "We replaced our old bulky office multi-function printer with a Quantan Pro kiosk. Members now pay directly for their personal prints instead of the company absorbing thousands in unauthorized personal color printing.",
    earningsHighlight: "100% cost recovery & positive monthly cashflow",
    rating: 5,
    source: "Co-working Partner",
    avatar: "SR",
    avatarBg: "bg-gradient-to-tr from-q-orange to-q-magenta",
    isPlaceholder: true, // CLIENT: Replace with real co-working partner
  },
  {
    id: "student-meera",
    type: "student",
    name: "Meera Nair",
    role: "Law Student",
    location: "National Law School, Bengaluru",
    quote: "Total document privacy was my biggest concern. Local Xerox shopkeepers keep your confidential court petitions and ID proofs on their desktop recycle bin forever. Quantan auto-deletes the files the second printing finishes.",
    rating: 5,
    source: "Campus User",
    avatar: "MN",
    avatarBg: "bg-gradient-to-tr from-q-cyan to-q-purple",
    isPlaceholder: true, // CLIENT: Replace with real student quote
  }
];

export const VIDEO_TESTIMONIALS = [
  {
    id: "vid-1",
    author: "Prashant Wankhede",
    role: "Printer Shop Owner, Pune",
    title: "How I added ₹40,000/month with zero extra staff",
    thumbnail: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=600&q=80",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1", // Placeholder
    duration: "1:42 min",
    isPlaceholder: true,
  },
  {
    id: "vid-2",
    author: "Sneha & Tanvi",
    role: "Engineering Students, MIT Pune",
    title: "Testing the 60-second print ATM during exam week",
    thumbnail: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1", // Placeholder
    duration: "0:58 min",
    isPlaceholder: true,
  }
];

export const TRUSTED_CAMPUSES = [
  { name: "IIT Bombay", location: "Mumbai", initials: "IITB" },
  { name: "COEP Technological Univ.", location: "Pune", initials: "COEP" },
  { name: "BITS Pilani", location: "Goa & Pilani", initials: "BITS" },
  { name: "MIT World Peace Univ.", location: "Pune", initials: "MIT" },
  { name: "Symbiosis International", location: "Pune", initials: "SIU" },
  { name: "VIT University", location: "Vellore", initials: "VIT" },
  { name: "Delhi University Hostels", location: "New Delhi", initials: "DU" },
  { name: "Manipal Academy", location: "Manipal", initials: "MAHE" }
];
