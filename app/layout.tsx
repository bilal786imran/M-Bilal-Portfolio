import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" })
const _inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "M-Bilal | Portfolio",
  description:
    "A clean and modern portfolio showcasing my skills in HTML, CSS, JavaScript, React, and front-end development. Explore my projects, experience, and creative work.",
  keywords: [
    "Portfolio",
    "Front-End Developer",
    "Web Developer",
    "React Developer",
    "JavaScript",
    "HTML",
    "CSS",
    "Bootstrap",
    "Next.js",
    "M-Bilal",
  ],
  
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${_inter.variable} ${_playfair.variable} font-sans antialiased bg-background`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
