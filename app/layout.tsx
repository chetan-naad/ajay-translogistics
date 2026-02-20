import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: {
    default: "Ajay Translogistics Pvt Ltd | Beyond Satisfaction",
    template: "%s | Ajay Translogistics",
  },
  description:
    "Full Truck Load (FTL) logistics services across India with 19+ years of experience. GPS-enabled fleet, live tracking, and containerized delivery solutions.",
  keywords: [
    "logistics",
    "FTL transport",
    "full truck load",
    "India logistics",
    "cargo transport",
    "B2B logistics",
    "GPS fleet tracking",
  ],
}

export const viewport: Viewport = {
  themeColor: "#1e3a5f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
