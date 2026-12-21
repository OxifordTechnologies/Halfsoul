import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import CompanyChatbot from "@/components/CompanyChatbot";
import BackButton from "@/components/BackButton";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "HALF SOUL INTERIORS — Live Unique",
    template: "%s | HALF SOUL INTERIORS",
  },
  description:
    "Every space has two halves — the physical structure and the emotional experience within it. HALF SOUL INTERIORS crafts refined, timeless spaces.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    title: "HALF SOUL INTERIORS — Live Unique",
    description:
      "Thoughtfully designed spaces. Timeless materials. A feeling that stays.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#F6F3EE] text-[#262626] font-sans">
        {children}
        <BackButton />
        <CompanyChatbot />
      </body>
    </html>
  );
}
