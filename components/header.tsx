"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useEffect, useState } from "react"
import { useTranslation } from "@/components/translation-provider"
import { useAuth } from "@/components/auth-provider"

const navigation = [
  { name: "dashboard", href: "/" },
  { name: "exchange", href: "/exchange" },
  { name: "history", href: "/history" },
  { name: "news", href: "/news" },
  { name: "wallets", href: "/wallets" },
]

export function Header() {
  const pathname = usePathname()
  const { t } = useTranslation()
  const { signOut } = useAuth()
  const [userProfile, setUserProfile] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
  })
  const [profilePhoto, setProfilePhoto] = useState("")

  // Load user profile data
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile")
    const savedPhoto = localStorage.getItem("profilePhoto")

    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile))
    }
    if (savedPhoto) {
      setProfilePhoto(savedPhoto)
    }

    // Listen for storage changes to update header when profile changes
    const handleStorageChange = () => {
      const updatedProfile = localStorage.getItem("userProfile")
      const updatedPhoto = localStorage.getItem("profilePhoto")

      if (updatedProfile) {
        setUserProfile(JSON.parse(updatedProfile))
      }
      if (updatedPhoto) {
        setProfilePhoto(updatedPhoto)
      } else {
        setProfilePhoto("")
      }
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gradient-to-r dark:from-[#1e2532] dark:to-[#252d3d] border-b border-gray-200 dark:border-gray-700/30 dark:backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 dark:from-[#60a5fa] dark:to-[#3b82f6] bg-clip-text text-transparent">
                CurrencyEx
              </h1>
              <span className="text-sm text-gray-500 dark:text-gray-400">Simulator</span>
            </div>
          </div>

          <nav className="flex items-center space-x-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-500/10 to-blue-600/10 dark:from-[#60a5fa]/20 dark:to-[#3b82f6]/20 text-blue-600 dark:text-[#60a5fa] border border-blue-200 dark:border-[#60a5fa]/30"
                      : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gradient-to-r dark:hover:from-gray-700/50 dark:hover:to-gray-600/50"
                  }`}
                >
                  {t(item.name as any)}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gradient-to-r dark:hover:from-gray-700/30 dark:hover:to-gray-600/30 rounded-lg px-2 py-1 transition-all duration-200">
                  <Avatar className="h-8 w-8 ring-2 ring-blue-500/20 dark:ring-[#60a5fa]/30">
                    {profilePhoto ? (
                      <img
                        src={profilePhoto || "/placeholder.svg"}
                        alt="Profile"
                        className="w-full h-full object-cover rounded-full"
                      />
                    ) : (
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 dark:from-[#60a5fa] dark:to-[#3b82f6] text-white dark:text-gray-100 text-sm font-semibold">
                        {userProfile.firstName[0]}
                        {userProfile.lastName[0]}
                      </AvatarFallback>
                    )}
                  </Avatar>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-200">
                    {userProfile.firstName} {userProfile.lastName}
                  </span>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-56 dark:bg-gradient-to-br dark:from-[#252d3d] dark:to-[#2d3748] dark:border-gray-700/30 dark:backdrop-blur-sm"
              >
                <DropdownMenuItem className="dark:hover:bg-gradient-to-r dark:hover:from-gray-700/50 dark:hover:to-gray-600/50 dark:text-gray-300 transition-all duration-200">
                  <Link href="/settings" className="w-full">
                    {t("settings")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="dark:bg-gray-700/50" />
                <DropdownMenuItem
                  className="text-red-600 dark:hover:bg-gradient-to-r dark:hover:from-red-900/20 dark:hover:to-red-800/20 transition-all duration-200"
                  onClick={signOut}
                >
                  <span>{t("signOut")}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  )
}
