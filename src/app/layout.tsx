import type { Metadata, Viewport } from "next";
import MobileBottomNav from "@/components/MobileBottomNav";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Shifa Homoeopathic Clinic — Dr. Adam Farid Nadaf | 25 Years Experience",
  description:
    "Dr. Adam Farid Nadaf — 25 years of Homoeopathic practice specializing in Liver Cirrhosis, Kidney Failure, Acute Renal Failure (ARF), and individualized Homoeopathic treatment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white pb-20 text-[#141816] antialiased selection:bg-emerald-500/20 selection:text-emerald-900 md:pb-0">
        {children}
        <MobileBottomNav />
      </body>
    </html>
  );
}
