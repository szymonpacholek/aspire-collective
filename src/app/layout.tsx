import type { Metadata } from "next";
import { Inter, Kanit, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const kanit = Kanit({
  variable: "--font-kanit",
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aspire Collective",
  description:
    "An immersive narrative experience transforming abstract dreams into concrete reality through mentoring services.",
  openGraph: {
    title: "Aspire Collective",
    description: "Transform abstract dreams into concrete reality.",
    type: "website",
  },
};

import SmoothScroll from "@/app/components/SmoothScroll";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        inter.variable,
        kanit.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <body className="min-h-full flex flex-col font-sans bg-black text-white overflow-x-hidden w-full">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
