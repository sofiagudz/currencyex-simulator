"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, Eye, EyeOff, ArrowLeft } from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import { useTranslation } from "@/components/translation-provider"
import { useTheme } from "@/components/theme-provider"

export default function SignUp() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { signUp } = useAuth()
  const { t } = useTranslation()
  const { setTheme } = useTheme()
  const router = useRouter()

  // Apply guest preferences on component mount
  useEffect(() => {
    const guestPreferences = localStorage.getItem("guestPreferences")
    if (guestPreferences) {
      const preferences = JSON.parse(guestPreferences)
      if (preferences.darkMode !== undefined) {
        setTheme(preferences.darkMode ? "dark" : "light")
      }
    }
  }, [setTheme])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
      setError("Please fill in all required fields")
      setIsLoading(false)
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      setIsLoading(false)
      return
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters long")
      setIsLoading(false)
      return
    }

    try {
      const success = await signUp(formData)
      if (success) {
        // Transfer guest preferences to user preferences
        const guestPreferences = localStorage.getItem("guestPreferences")
        if (guestPreferences) {
          const preferences = JSON.parse(guestPreferences)
          localStorage.setItem(
            "userPreferences",
            JSON.stringify({
              language: preferences.language || "en",
              darkMode: preferences.darkMode || false,
              currency: "usd",
              timezone: "utc-5",
            }),
          )
          localStorage.removeItem("guestPreferences")
        }
        router.push("/")
      } else {
        setError("Failed to create account. Please try again.")
      }
    } catch (err) {
      setError("An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gradient-to-br dark:from-[#0f1419] dark:to-[#1a202c] py-12 px-4 sm:px-6 lg:px-8 pt-24">
      <Card className="w-full max-w-md dark:bg-gradient-to-br dark:from-[#1e2532] dark:to-[#252d3d] dark:border-gray-700/30">
        <CardHeader className="text-center">
          <div className="flex items-center justify-between mb-4">
            <Link href="/landing">
              <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                <ArrowLeft className="h-4 w-4" />
                <span>{t("goBack")}</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 dark:from-[#60a5fa] dark:to-[#3b82f6] bg-clip-text text-transparent">
                CurrencyEx
              </h1>
              <span className="text-sm text-gray-500 dark:text-gray-400">Simulator</span>
            </div>
            <div className="w-20"></div> {/* Spacer for centering */}
          </div>
          <CardTitle className="text-2xl font-bold">{t("signUp")}</CardTitle>
          <p className="text-muted-foreground">{t("createAccount")}</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">{t("firstNameRequired")}</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                  className="mt-3"
                  disabled={isLoading}
                />
              </div>
              <div>
                <Label htmlFor="lastName">{t("lastNameRequired")}</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  className="mt-3"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email">{t("emailRequired")}</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john.doe@example.com"
                className="mt-3"
                disabled={isLoading}
              />
            </div>

            <div>
              <Label htmlFor="phone">{t("phoneNumber")}</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 123-4567"
                className="mt-3"
                disabled={isLoading}
              />
            </div>

            <div>
              <Label htmlFor="password">{t("passwordRequired")}</Label>
              <div className="relative mt-3">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder={t("enterPassword")}
                  disabled={isLoading}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="confirmPassword">{t("confirmPasswordRequired")}</Label>
              <div className="relative mt-3">
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder={t("confirmPasswordPlaceholder")}
                  disabled={isLoading}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  disabled={isLoading}
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {error && (
              <div className="flex items-center space-x-2 text-red-600 text-sm">
                <AlertCircle className="h-4 w-4" />
                <span>{error}</span>
              </div>
            )}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? t("creatingAccount") : t("signUp")}
            </Button>

            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                {t("alreadyHaveAccount")}{" "}
                <Link href="/auth/signin" className="text-blue-600 dark:text-[#60a5fa] hover:underline">
                  {t("signIn")}
                </Link>
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
