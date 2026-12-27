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
  title: "Prabhath Vinay Vipparthi — AI/ML Engineer | LLM & RAG Systems",
  description:
    "AI/ML Engineer with about four years of experience across Scale AI and HCLTech, working on LLM/RAG applications, NLP classification, model evaluation, and data pipelines. M.S. in Data Science, NJIT.",
  keywords: [
    "AI/ML Engineer", "Machine Learning Engineer", "LLM", "RAG", "NLP",
    "LLM Evaluation", "PyTorch", "Databricks", "PySpark", "Prabhath Vinay Vipparthi", "NJIT",
    "Scale AI", "HCLTech",
  ],
  authors: [{ name: "Prabhath Vinay Vipparthi" }],
  openGraph: {
    title: "Prabhath Vinay Vipparthi — AI/ML Engineer | LLM & RAG Systems",
    description: "LLM/RAG applications · NLP · model evaluation · data pipelines · Scale AI · HCLTech.",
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
