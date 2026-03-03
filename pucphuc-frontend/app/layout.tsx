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

export const metadata: Metadata = {
  title: "Laptop - Điện thoại & Xe máy thanh lý tại Cần Thơ - Nhựt Tân Store - Uy tín & Giá tốt",
  description:
    "Nhựt Tân Store cung cấp Laptop, Điện thoại, Xe máy thanh lý tại Cần Thơ với giá tốt, dịch vụ uy tín và bảo hành đầy đủ.",

  verification: {
    google: "ab364ec967c45f99",
  },

  keywords: [
    "Laptop Cần Thơ",
    "Laptop cũ Cần Thơ",
    "Laptop thanh lý Cần Thơ",
    "Điện thoại cũ Cần Thơ",
    "Điện thoại Cần Thơ",
    "Điện thoại thanh lý Cần Thơ",
    "Điện thoại cũ Cần Thơ",
    "Xe máy Cần Thơ",
    "Xe máy cũ Cần Thơ",
    "Xe máy thanh lý Cần Thơ",
    "Nhựt Tân Store",
    "nhuttanstore",
    "Nhựt Tân Cần Thơ",
    "Nhựt Tân",
    "Cửa hàng Nhựt Tân Cần Thơ",
    "Cầm đồ uy tín Cần Thơ",
    "Mua laptop cũ Cần Thơ",
    "Trả góp 0% Cần Thơ",
    "Laptop gaming Cần Thơ",
    "iPhone thanh lý Cần Thơ",
    "Xe máy Cần Thơ",
    "Xe máy cũ Cần Thơ",
    "Cửa hàng điện thoại Xuân Khánh",
    "nhựt tân cần thơ"
  ],
  authors: [{ name: "Nhựt Tân Store" }],
  openGraph: {
    title:
      "Nhựt Tân Store - Laptop, Điện thoại & Xe máy thanh lý tại Cần Thơ",
    description:
      "Mua sắm Laptop, Điện thoại, Xe máy thanh lý tại Nhựt Tân Store Cần Thơ với giá tốt và dịch vụ uy tín.",
    url: "https://nhuttanstore.com",
    siteName: "Nhựt Tân Store",
    images: [
      {
        url: "https://nhuttanstore.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Nhựt Tân Store - Laptop, Điện thoại & Xe máy tại Cần Thơ",
      },
    ],
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nhựt Tân Store - Laptop, Điện thoại & Xe máy tại Cần Thơ",
    description:
      "Laptop, Điện thoại, Xe máy thanh lý tại Cần Thơ với giá tốt và bảo hành uy tín.",
    images: [
      "https://nhuttanstore.com/logo.png",
    ],
    site: "@NhutTanStore",
  },
  metadataBase: new URL("https://nhuttanstore.com"),
};

// JSON-LD Structured Data cho LocalBusiness
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "Nhựt Tân Store",
  image: "https://nhuttanstore.com/logo.png",
  url: "https://nhuttanstore.com",
  telephone: "0936636399",
  priceRange: "$$",
  currenciesAccepted: "VND",
  paymentAccepted: ["Cash", "Credit Card", "Bank Transfer"],

  address: {
    "@type": "PostalAddress",
    streetAddress: "102 Đường 3/2, Phường Xuân Khánh",
    addressLocality: "Cần Thơ",
    addressRegion: "CT",
    postalCode: "900000",
    addressCountry: "VN",
  },

  geo: {
    "@type": "GeoCoordinates",
    latitude: "10.0452",
    longitude: "105.7469",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "08:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "09:00",
      closes: "18:00",
    },
  ],
  sameAs: ["https://www.facebook.com/camdouytincantho/"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased relative`}
      >
        {/* Structured data cho SEO */}
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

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
