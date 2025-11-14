import type React from "react"
import Footer from "@/src/components/Footer"
import Header from "@/src/components/Header"
import ScrollToTop from "@/src/components/ScrollToTop"
import { Inter } from 'next/font/google'
import "../src/styles/index.css"
import { Toaster } from "@/components11/ui/toaster"
import { Providers } from "@/src/app/providers"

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
          <ScrollToTop />
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}

