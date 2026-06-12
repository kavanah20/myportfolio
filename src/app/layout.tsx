import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/themeprovider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kavana H | Frontend Developer",
  description:
    "Portfolio of Kavana H — Frontend Developer specializing in React, Next.js, and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen transition-colors duration-300 bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark`}>
        <ThemeProvider>
      <Navbar />
        <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}