import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ShaktiFlow Motivator",
  description: "Daily yogic motivation crafted for ShaktiFlow by Sheryl",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} bg-gradient-to-br from-sunrise-50 via-white to-sunrise-100 text-slate-900 font-body`}
      >
        {children}
      </body>
    </html>
  );
}
