import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata: Metadata = { title: "SiteTailor: AI messaging intelligence for B2B teams", description: "AI that analyzes each buyer segment, predicts objections and recommends the website message to ship." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body><Header />{children}<Footer /></body></html>);
}
