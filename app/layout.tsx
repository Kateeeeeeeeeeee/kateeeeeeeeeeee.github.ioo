import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LUXE - 프리미엄 패션 브랜드",
  description: "혁신적인 디자인과 지속가능한 패션으로 새로운 라이프스타일을 제안하는 프리미엄 브랜드 LUXE입니다.",
  keywords: "패션, 프리미엄, 의류, 액세서리, 지속가능한 패션, LUXE",
  authors: [{ name: "LUXE" }],
  openGraph: {
    title: "LUXE - 프리미엄 패션 브랜드",
    description: "혁신적인 디자인과 지속가능한 패션으로 새로운 라이프스타일을 제안합니다",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
