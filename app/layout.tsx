import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Manish Singh - Portfolio",
  description:
    "B.Tech Graduate & Software Engineer specializing in Full-Stack Development",
  keywords: [
    "Manish Singh",
    "Portfolio",
    "Software Engineer",
    "Full Stack Developer",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Manish Singh" }],
  creator: "Manish Singh",
  openGraph: {
    type: "website",
    locale: "en_US",
    // url: "https://pranav26.netlify.app/",
    title: "Manish Singh - Portfolio",
    description:
      "B.Tech Graduate & Software Engineer specializing in Full-Stack Development",
    siteName: "Pranav Kumar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manish Singh - Portfolio",
    description:
      "B.Tech Graduate & Software Engineer specializing in Full-Stack Development",
  },
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body className={inter.className} suppressHydrationWarning={true}>
        {children}
      </body>
    </html>
  );
}
