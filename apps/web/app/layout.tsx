import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ServiceWorkerRegistration } from "@/components/service-worker-registration";

export const metadata: Metadata = {
  applicationName: "TropiCare AI",
  title: {
    default: "TropiCare AI Disease Assistant",
    template: "%s | TropiCare AI"
  },
  description: "A mobile-first React PWA using local symptom rules for an AI practical assignment.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "TropiCare AI"
  },
  formatDetection: { telephone: false },
  icons: {
    apple: "/icons/apple-touch-icon.png"
  }
};

export const viewport: Viewport = {
  themeColor: "#087f6b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ServiceWorkerRegistration />
        {children}
      </body>
    </html>
  );
}
