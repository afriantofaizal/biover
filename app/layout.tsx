import type { Metadata } from "next"
import { Science_Gothic, Rajdhani } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/src/lib/utils"
import { Navbar } from "@/components/ui/global/navbar"

const scienceGothic = Science_Gothic({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
})

const rajdhani = Rajdhani({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: {
    template: "%s | Biover",
    default: "Biover | Trusted Biometric Solutions",
  },
  description:
    "We are an independent provider of trusted biometric solutions for governments and enterprises.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "scroll-smooth antialiased",
        scienceGothic.variable,
        rajdhani.variable,
        "font-sans",
      )}
    >
      <body>
        <a
          href="#main"
          className="sr-only rounded-md bg-background px-4 py-3 font-medium text-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:px-4 focus:py-3"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
