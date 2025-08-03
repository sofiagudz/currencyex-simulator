"use client"

import type React from "react"

import { usePathname } from "next/navigation"
import { useAuth } from "@/components/auth-provider"
import { Header } from "@/components/header"

interface AuthWrapperProps {
  children: React.ReactNode
}

export function AuthWrapper({ children }: AuthWrapperProps) {
  const { isAuthenticated, isLoading } = useAuth()
  const pathname = usePathname()

  // Auth pages don't need the wrapper
  const isAuthPage = pathname.startsWith("/auth/")

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gradient-to-br dark:from-[#0f1419] dark:to-[#1a202c]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-[#60a5fa] mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  // If user is not authenticated and not on auth pages, show landing page
  if (!isAuthenticated && !isAuthPage) {
    return children // This will be the landing page
  }

  // If user is authenticated and on auth pages, redirect to dashboard
  if (isAuthenticated && isAuthPage) {
    window.location.href = "/"
    return null
  }

  // If user is authenticated and not on auth pages, show the app
  if (isAuthenticated && !isAuthPage) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gradient-to-br dark:from-[#0f1419] dark:to-[#1a202c]">
        <Header />
        <main className="flex justify-center items-start min-h-screen bg-gray-50 dark:bg-transparent py-8 pt-24">
          <div className="w-[1088px] min-h-fit bg-white dark:bg-gradient-to-br dark:from-[#1e2532] dark:to-[#252d3d] rounded-xl shadow-lg dark:shadow-2xl border border-gray-200 dark:border-gray-700/30 dark:backdrop-blur-sm">
            <div className="p-8">{children}</div>
          </div>
        </main>
      </div>
    )
  }

  // For auth pages, just return the children without wrapper
  return children
}
