import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import CursorGlow from "@/components/CursorGlow";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prabhath Vinay Vipparthi — AI/ML Engineer · Data Scientist",
  description:
    "MS Data Science, NJIT (GPA 3.7, May 2026). 4 years building production ML systems, NLP pipelines, and RAG platforms at Scale AI and HCLTech.",
  keywords: [
    "Data Scientist", "AI Engineer", "ML Engineer", "Machine Learning",
    "NLP", "RAG", "MLOps", "PySpark", "Prabhath Vinay Vipparthi", "NJIT",
    "Scale AI", "HCLTech",
  ],
  authors: [{ name: "Prabhath Vinay Vipparthi" }],
  openGraph: {
    title: "Prabhath Vinay Vipparthi — AI/ML Engineer · Data Scientist",
    description: "Production ML systems · RAG · 5.97M-row data pipelines · Scale AI · HCLTech.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${display.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var d=s?s==='dark':m;document.documentElement.setAttribute('data-theme',d?'dark':'light');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <CursorGlow />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
