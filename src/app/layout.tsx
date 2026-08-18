import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { person } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = `${person.name} — ${person.title}`;

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: person.intro,
  authors: [{ name: person.name, url: person.github }],
  keywords: [
    "Aries Lacson",
    "AI Engineer",
    "LLM Backend Engineer",
    "RAG",
    "Retrieval-Augmented Generation",
    "Java Spring Boot",
    "Python Backend",
    "Recommendation Systems",
    "Distributed Systems",
  ],
  openGraph: {
    title,
    description: person.intro,
    type: "website",
    locale: "en_US",
    siteName: person.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: person.intro,
  },
};

export const viewport: Viewport = {
  themeColor: "#05070d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
