"use client";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/common/Preloader";
import { useRouteLoader } from "@/hooks/useRouteLoader";
import ReduxProvider from "@/redux/services/ReduxProvider";
import ToastProvider from "@/components/common/ToastProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  const loading = useRouteLoader();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>
        <ReduxProvider>
          <ToastProvider />
          <Preloader loading={loading} />
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
