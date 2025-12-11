import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { appWithTranslation } from 'next-i18next';
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Readiness Eritrea Knowledge Platform",
  description: "Access climate readiness resources, tools, and guidance for Eritrea",
  keywords: ["Eritrea", "Climate", "Readiness", "Knowledge", "Platform", "GCF"],
  authors: [{ name: "Readiness Eritrea Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Readiness Eritrea Knowledge Platform",
    description: "Access climate readiness resources, tools, and guidance for Eritrea",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Readiness Eritrea Knowledge Platform",
    description: "Access climate readiness resources, tools, and guidance for Eritrea",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
