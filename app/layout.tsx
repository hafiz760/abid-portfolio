import type { Metadata } from "next"
import { Manrope, Sora } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans"
})

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display"
})

export const metadata: Metadata = {
  title: "Muhammad Abid Ijaz | WordPress Developer",
  description:
    "Muhammad Abid Ijaz is a WordPress Developer specializing in custom websites, WooCommerce, performance optimization, and SEO-friendly builds.",
  openGraph: {
    title: "Muhammad Abid Ijaz | WordPress Developer",
    description:
      "WordPress developer with 3+ years of experience in custom builds, WooCommerce, and performance-first sites.",
    type: "website"
  },
  metadataBase: new URL("https://example.com")
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${sora.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
