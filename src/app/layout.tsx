import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers"
import { UserButton } from "@/components/UserButton"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saint Bank",
  description: "Modern Banking application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* We add a simple header to hold the button */}
        <header className="p-4 flex justify-end bg-white shadow-sm">
          <UserButton /> {/* 2. Add the UserButton component here */}
        </header>
        <Providers>
        {children}
        </Providers>
      </body>
    </html>
  );
}
