import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { siteUrl } from "~/content/site";

import { ThemeProvider } from "../components/theme-provider";
import "../styles/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const defaultTitle = "Martin Bartolo | Fullstack Engineer";
const defaultDescription =
  "Martin Bartolo is a fullstack engineer from Malta, shipping production web and mobile software from start to finish with TypeScript, React, Next.js, React Native, and Node.js.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Martin Bartolo",
  },
  description: defaultDescription,
  keywords: [
    "Martin Bartolo",
    "Fullstack Engineer",
    "Frontend Engineer",
    "Frontend Developer",
    "Software Engineer",
    "React",
    "Next.js",
    "React Native",
    "TypeScript",
    "Node.js",
    "Malta",
    "Portfolio",
    "Resume",
  ],
  authors: [{ name: "Martin Bartolo", url: siteUrl }],
  creator: "Martin Bartolo",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: defaultTitle,
    description: defaultDescription,
    siteName: "Martin Bartolo",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    creator: "@martinbartolo",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Martin Bartolo",
  url: siteUrl,
  jobTitle: "Fullstack Engineer",
  email: "mailto:martin9oh9@gmail.com",
  worksFor: {
    "@type": "Organization",
    name: "Bynario",
    url: "https://bynar.io",
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "MT",
  },
  knowsAbout: [
    "Software Engineering",
    "React",
    "Next.js",
    "React Native",
    "TypeScript",
    "Node.js",
  ],
  sameAs: [
    "https://github.com/martinbartolo",
    "https://www.linkedin.com/in/martinbartolo",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="bg-background min-h-screen font-sans antialiased">
        <ThemeProvider>
          <main className="min-h-screen overflow-x-clip">
            <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6">
              {children}
            </div>
          </main>
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {/* Cookie-free page views and real visitors' Core Web Vitals, only on Vercel builds */}
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
