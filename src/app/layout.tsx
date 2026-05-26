import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getSiteUrl } from "@/lib/env";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Briefly — Trending stories in 60 seconds",
    template: "%s — Briefly"
  },
  description: "Understand the internet in 60 seconds. Top trending stories with sharp AI summaries.",
  openGraph: {
    type: "website",
    title: "Briefly — Trending stories in 60 seconds",
    description: "Top trending stories with sharp AI summaries.",
    url: "/"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="min-h-dvh">
          <Navbar />
          <main className="mx-auto w-full max-w-6xl px-4 pb-10 pt-6">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
