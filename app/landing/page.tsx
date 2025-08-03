"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Wallet,
  TrendingUp,
  History,
  Newspaper,
  Shield,
  Zap,
  Globe,
  BarChart3,
  ArrowRight,
  CheckCircle,
  Sun,
  Moon,
  Languages,
} from "lucide-react"
import { useTranslation } from "@/components/translation-provider"
import { useTheme } from "@/components/theme-provider"
import type { Language } from "@/utils/translations"
import { useEffect, useState } from "react"

export default function Landing() {
  const { t, language, setLanguage } = useTranslation()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Ensure component is mounted before showing theme-dependent content
  useEffect(() => {
    setMounted(true)
  }, [])

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage)
    // Save to localStorage for persistence
    const preferences = JSON.parse(localStorage.getItem("guestPreferences") || "{}")
    preferences.language = newLanguage
    localStorage.setItem("guestPreferences", JSON.stringify(preferences))
  }

  const handleThemeToggle = () => {
    const newTheme = theme === "dark" ? "light" : "dark"
    setTheme(newTheme)
    // Save to localStorage for persistence
    const preferences = JSON.parse(localStorage.getItem("guestPreferences") || "{}")
    preferences.darkMode = newTheme === "dark"
    localStorage.setItem("guestPreferences", JSON.stringify(preferences))
  }

  const features = [
    {
      icon: <Wallet className="h-8 w-8 text-blue-600 dark:text-[#60a5fa]" />,
      title: t("virtualWallets"),
      description: t("virtualWalletsDesc"),
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-green-600" />,
      title: t("currencyExchangeFeature"),
      description: t("currencyExchangeFeatureDesc"),
    },
    {
      icon: <History className="h-8 w-8 text-purple-600" />,
      title: t("transactionHistoryFeature"),
      description: t("transactionHistoryFeatureDesc"),
    },
    {
      icon: <Newspaper className="h-8 w-8 text-orange-600" />,
      title: t("financialNewsFeature"),
      description: t("financialNewsFeatureDesc"),
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-teal-600" />,
      title: t("liveMarketData"),
      description: t("liveMarketDataDesc"),
    },
    {
      icon: <Shield className="h-8 w-8 text-red-600" />,
      title: t("safeLearning"),
      description: t("safeLearningDesc"),
    },
  ]

  const benefits = [
    t("learnWithoutRisk"),
    t("practiceWithRealData"),
    t("understandPortfolio"),
    t("trackPerformance"),
    t("stayInformed"),
    t("buildConfidence"),
  ]

  if (!mounted) {
    return null // Prevent hydration mismatch
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gradient-to-br dark:from-[#0f1419] dark:to-[#1a202c]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gradient-to-r dark:from-[#1e2532] dark:to-[#252d3d] border-b border-gray-200 dark:border-gray-700/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 dark:from-[#60a5fa] dark:to-[#3b82f6] bg-clip-text text-transparent">
                CurrencyEx
              </h1>
              <span className="text-sm text-gray-500 dark:text-gray-400">Simulator</span>
            </div>

            <div className="flex items-center space-x-4">
              {/* Language Selector */}
              <Select value={language} onValueChange={handleLanguageChange}>
                <SelectTrigger className="w-32 bg-transparent border-gray-300 dark:border-gray-600">
                  <div className="flex items-center space-x-2">
                    <Languages className="h-4 w-4" />
                    <SelectValue />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">{t("english")}</SelectItem>
                  <SelectItem value="es">{t("spanish")}</SelectItem>
                  <SelectItem value="fr">{t("french")}</SelectItem>
                  <SelectItem value="de">{t("german")}</SelectItem>
                  <SelectItem value="ja">{t("japanese")}</SelectItem>
                </SelectContent>
              </Select>

              {/* Theme Toggle */}
              <Button
                variant="outline"
                size="icon"
                onClick={handleThemeToggle}
                className="bg-transparent border-gray-300 dark:border-gray-600"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>

              <Link href="/auth/signin">
                <Button variant="outline" className="bg-transparent">
                  {t("signIn")}
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button>{t("signUp")}</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 pt-32">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-bold mb-6 text-5xl">
              {t("heroTitle")}
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-blue-500 dark:from-[#60a5fa] dark:to-[#3b82f6] bg-clip-text text-transparent">
                {t("heroTitleHighlight")}
              </span>
            </h1>
            <p className="text-muted-foreground mb-8 leading-relaxed text-lg">{t("heroDescription")}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup">
                <Button size="lg" className="text-lg px-8 py-3">
                  {t("startLearningToday")}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/auth/signin">
                <Button size="lg" variant="outline" className="text-lg px-8 py-3 bg-transparent">
                  {t("signInToContinue")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white dark:bg-gradient-to-br dark:from-[#1e2532] dark:to-[#252d3d]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">{t("everythingYouNeed")}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t("everythingYouNeedDesc")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="dark:bg-gradient-to-br dark:from-[#2a2f3e] dark:to-[#334155] dark:border-gray-700/30 hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-gray-100 dark:bg-gray-800/50 rounded-lg">{feature.icon}</div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">{t("whyChoose")}</h2>
              <p className="text-xl text-muted-foreground mb-8">{t("whyChooseDesc")}</p>

              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="dark:bg-gradient-to-br dark:from-[#2a2f3e] dark:to-[#334155] dark:border-gray-700/30">
                <CardContent className="p-6 text-center">
                  <Globe className="h-12 w-12 text-blue-600 dark:text-[#60a5fa] mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{t("globalMarkets")}</h3>
                  <p className="text-sm text-muted-foreground">{t("globalMarketsDesc")}</p>
                </CardContent>
              </Card>

              <Card className="dark:bg-gradient-to-br dark:from-[#2a2f3e] dark:to-[#334155] dark:border-gray-700/30">
                <CardContent className="p-6 text-center">
                  <Zap className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{t("realTimeData")}</h3>
                  <p className="text-sm text-muted-foreground">{t("realTimeDataDesc")}</p>
                </CardContent>
              </Card>

              <Card className="dark:bg-gradient-to-br dark:from-[#2a2f3e] dark:to-[#334155] dark:border-gray-700/30">
                <CardContent className="p-6 text-center">
                  <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{t("riskFree")}</h3>
                  <p className="text-sm text-muted-foreground">{t("riskFreeDesc")}</p>
                </CardContent>
              </Card>

              <Card className="dark:bg-gradient-to-br dark:from-[#2a2f3e] dark:to-[#334155] dark:border-gray-700/30">
                <CardContent className="p-6 text-center">
                  <BarChart3 className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{t("analytics")}</h3>
                  <p className="text-sm text-muted-foreground">{t("analyticsDesc")}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-500 dark:from-[#60a5fa] dark:to-[#3b82f6]">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">{t("readyToStart")}</h2>
            <p className="text-xl text-blue-100 mb-8">{t("readyToStartDesc")}</p>
            <Link href="/auth/signup">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-8 py-3 bg-white text-blue-600 hover:bg-gray-100"
              >
                {t("createFreeAccount")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-white dark:bg-gradient-to-br dark:from-[#1e2532] dark:to-[#252d3d] border-t border-gray-200 dark:border-gray-700/30">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 dark:from-[#60a5fa] dark:to-[#3b82f6] bg-clip-text text-transparent">
              CurrencyEx
            </h3>
            <span className="text-sm text-gray-500 dark:text-gray-400">Simulator</span>
          </div>
          <p className="text-muted-foreground">{t("footerText")}</p>
        </div>
      </footer>
    </div>
  )
}
