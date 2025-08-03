import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { TranslationProvider } from "@/components/translation-provider"
import { AuthProvider } from "@/components/auth-provider"
import { AuthWrapper } from "@/components/auth-wrapper"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "CurrencyEx Simulator",
  description: "Virtual currency exchange simulator",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <TranslationProvider>
            <ThemeProvider>
              <AuthWrapper>{children}</AuthWrapper>
            </ThemeProvider>
          </TranslationProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
