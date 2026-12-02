import { Inter } from "next/font/google";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { ToastProvider } from "@/components/providers/ToastProvider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "FundPulse — Crowdfunding for Verified Impact",
  description:
    "FundPulse is a trust-first crowdfunding platform where verified creators launch campaigns and supporters back real projects with credits.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="fundpulse">
      <body className={`${inter.variable} font-sans`}>
        <AuthProvider>
          <ToastProvider>{children}</ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}