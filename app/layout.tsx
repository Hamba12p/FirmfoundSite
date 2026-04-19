import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DeviceProvider } from "@/components/DeviceProvider";

/**
 * Viewport configuration for optimal mobile/responsive display
 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Firm Found Schools – Katabi Campus | Entebbe, Uganda",
  description: "A Christian-founded co-educational daycare, kindergarten and primary school in Katabi, Entebbe — building holistic, God-fearing leaders since 2010.",
  keywords: ["Firm Found Schools", "Katabi Campus", "Entebbe primary school", "Uganda school", "Christian school Entebbe"],
  openGraph: {
    title: "Firm Found Schools – Katabi Campus",
    description: "Warm, welcoming, unique and competent. Just the right school.",
    url: "https://firmfoundkatabi.ug",
    siteName: "Firm Found Schools Katabi",
    locale: "en_UG",
    type: "website",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#1A5C2A" />
      </head>
      <body>
        <DeviceProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </DeviceProvider>
      </body>
    </html>
  );
}
