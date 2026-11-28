import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Blamo — Premium Formal Wear",
  description: "Discover premium formal shirts and fashion at Blamo.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#111111]">
        <Navbar />
        <main className="flex-1 pt-[68px]">{children}</main>
      </body>
    </html>
  );
}
