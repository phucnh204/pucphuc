import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import AppLoadingProvider from "@/components/AppLoadingProvider";
import ReactQueryProvider from "@/components/ReactQueryProvider";
import { Toaster } from "sonner";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased relative`}
      >


        <ReactQueryProvider>
          <AppLoadingProvider>
            <Toaster position="top-right" richColors closeButton />

            {/* Nội dung chính */}
            <main>{children}</main>
          </AppLoadingProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
