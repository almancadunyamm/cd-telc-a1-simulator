export const dynamic = "force-dynamic";
import "./globals.css";
import type { Metadata } from "next";
import WhatsAppButton from "./components/WhatsAppButton";
import AppSplash from "./components/AppSplash";
import RefCapture from "./components/RefCapture";

export const metadata: Metadata = {
  title: "Almanca Okulum",
  description: "Almanca öğrenme ve TELC hazırlık platformu",
  icons: {
    icon: "/images/icon.png",
    apple: "/images/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  themeColor: "#0052FD",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Almanca Okulum",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <AppSplash />
        <RefCapture />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}