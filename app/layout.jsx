import "./premium.css";
import "./extras.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

export const metadata = {
  title: "Quantan — Self-service printing kiosks, open 24/7",
  description:
    "Upload from your phone, pay by UPI, collect crisp prints in under 45 seconds. Quantan is India's self-service printing network — for students, and for partners who want to earn from every page.",
};

export const viewport = { themeColor: "#0d1207" };

/* runs before first paint: enables the .js animation states; skips the intro curtain on repeat visits */
const boot = `document.documentElement.classList.add("js");try{if(sessionStorage.getItem("q-intro")==="1")document.documentElement.classList.add("no-curtain","intro-done")}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,500;12..96,600;12..96,700&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
          <MobileBar />
        </Providers>
      </body>
    </html>
  );
}
