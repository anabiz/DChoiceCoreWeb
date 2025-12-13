import type React from "react"
import Footer from "@/src/components/Footer"
import Header from "@/src/components/Header"
import ScrollToTop from "@/src/components/ScrollToTop"
import { Inter } from 'next/font/google'
import "../styles/index.css"
import { Toaster } from "@/src/components/Common/toaster"
import Analytics from "@/src/components/Analytics"

const inter = Inter({ subsets: ["latin"] })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <head />

      <body className={`bg-[#FCFCFC] dark:bg-black ${inter.className}`}>
        <Providers>
          <Header />
          {children}
          <Footer />
          <Analytics />
          <ScrollToTop />
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}

import { Providers } from "./providers"
