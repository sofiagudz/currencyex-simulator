"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, RefreshCw, ArrowUpDown } from "lucide-react"
import { TransactionDetailsModal } from "@/components/transaction-details-modal"
import { CreateWalletModal } from "@/components/wallet-modals"
import { convertCurrency, formatCurrency } from "@/utils/currency"
import { useTranslation } from "@/components/translation-provider"

export default function Dashboard() {
  const { t } = useTranslation()
  const [selectedTransaction, setSelectedTransaction] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [showCreateWalletModal, setShowCreateWalletModal] = useState(false)
  const [defaultCurrency, setDefaultCurrency] = useState("usd")

  // Load default currency from preferences
  useEffect(() => {
    const savedPreferences = localStorage.getItem("userPreferences")
    if (savedPreferences) {
      const preferences = JSON.parse(savedPreferences)
      setDefaultCurrency(preferences.currency || "usd")
    }
  }, [])

  const transactions = [
    {
      id: "TXN001",
      type: "exchange",
      fromCurrency: "USD",
      toCurrency: "EUR",
      fromAmount: 1000,
      toAmount: 850,
      rate: 0.85,
      status: "Completed",
      date: "1/15/2024",
      time: "2 hours ago",
    },
    {
      id: "TXN002",
      type: "exchange",
      fromCurrency: "GBP",
      toCurrency: "USD",
      fromAmount: 500,
      toAmount: 695,
      rate: 1.39,
      status: "Completed",
      date: "1/15/2024",
      time: "5 hours ago",
    },
    {
      id: "TXN003",
      type: "deposit",
      currency: "USD",
      amount: 5000,
      status: "Completed",
      date: "1/14/2024",
      time: "1 day ago",
    },
  ]

  const handleTransactionClick = (transaction: any) => {
    setSelectedTransaction(transaction)
    setIsModalOpen(true)
  }

  // Calculate total portfolio value in default currency
  const totalPortfolioUSD = 38200.5
  const totalPortfolioInDefaultCurrency = convertCurrency(totalPortfolioUSD, "usd", defaultCurrency)

  return (
    <div className="space-y-6">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="dark:bg-[#2a2f3e] dark:border-gray-700/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t("totalPortfolioValue")}</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalPortfolioInDefaultCurrency, defaultCurrency)}</div>
            <p className="text-xs text-green-600">+2.1% {t("fromLastMonth")}</p>
          </CardContent>
        </Card>

        <Card className="dark:bg-[#2a2f3e] dark:border-gray-700/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t("activeWallets")}</CardTitle>
            <div
              className="text-2xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700/30 rounded p-1 transition-colors"
              onClick={() => setShowCreateWalletModal(true)}
            >
              +
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">{t("acrossCurrencies")}</p>
          </CardContent>
        </Card>

        <Card className="dark:bg-[#2a2f3e] dark:border-gray-700/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t("todaysExchanges")}</CardTitle>
            <RefreshCw className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-blue-600">$15,420 {t("totalVolume")}</p>
          </CardContent>
        </Card>
      </div>

      {/* Wallet Balances and Live Rates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="dark:bg-[#2a2f3e] dark:border-gray-700/50">
          <CardHeader>
            <CardTitle>{t("walletBalances")}</CardTitle>
            <p className="text-sm text-muted-foreground">{t("currentHoldings")}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/30 rounded-lg border dark:border-gray-700/30">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  USD
                </div>
                <div>
                  <div className="font-medium">USD</div>
                  <div className="text-sm text-muted-foreground">$10,000</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium bg-green-600 text-white px-2 py-1 rounded border border-green-600">
                  +2.5%
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/30 rounded-lg border dark:border-gray-700/30">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  EUR
                </div>
                <div>
                  <div className="font-medium">EUR</div>
                  <div className="text-sm text-muted-foreground">€8,500.5</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium bg-red-600 text-white px-2 py-1 rounded border border-red-600">
                  -1.2%
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/30 rounded-lg border dark:border-gray-700/30">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  GBP
                </div>
                <div>
                  <div className="font-medium">GBP</div>
                  <div className="text-sm text-muted-foreground">£7,200.75</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium bg-green-600 text-white px-2 py-1 rounded border border-green-600">
                  +0.8%
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/30 rounded-lg border dark:border-gray-700/30">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  JPY
                </div>
                <div>
                  <div className="font-medium">JPY</div>
                  <div className="text-sm text-muted-foreground">¥1,200,000</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium bg-green-600 text-white px-2 py-1 rounded border border-green-600">
                  +1.5%
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/30 rounded-lg border dark:border-gray-700/30">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  CAD
                </div>
                <div>
                  <div className="font-medium">CAD</div>
                  <div className="text-sm text-muted-foreground">C$12,500.25</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium bg-red-600 text-white px-2 py-1 rounded border border-red-600">
                  -0.3%
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="dark:bg-[#2a2f3e] dark:border-gray-700/50">
          <CardHeader>
            <CardTitle>{t("liveExchangeRates")}</CardTitle>
            <p className="text-sm text-muted-foreground">{t("realtimeRates")}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <div>
                  <div className="font-medium">USD/EUR</div>
                  <div className="text-sm text-muted-foreground">0.85</div>
                </div>
              </div>
              <div className="text-red-600 text-sm">-0.12%</div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <div className="font-medium">USD/GBP</div>
                  <div className="text-sm text-muted-foreground">0.72</div>
                </div>
              </div>
              <div className="text-green-600 text-sm">+0.08%</div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <div className="font-medium">USD/JPY</div>
                  <div className="text-sm text-muted-foreground">120.45</div>
                </div>
              </div>
              <div className="text-green-600 text-sm">+1.25%</div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <div>
                  <div className="font-medium">EUR/GBP</div>
                  <div className="text-sm text-muted-foreground">0.85</div>
                </div>
              </div>
              <div className="text-red-600 text-sm">-0.05%</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="dark:bg-[#2a2f3e] dark:border-gray-700/50">
        <CardHeader>
          <CardTitle>{t("recentTransactions")}</CardTitle>
          <p className="text-sm text-muted-foreground">{t("latestActivities")}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {transactions.map((transaction, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/20 dark:border-gray-700/50 transition-colors cursor-pointer"
              onClick={() => handleTransactionClick(transaction)}
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gray-100 dark:bg-gray-700/50 rounded-full flex items-center justify-center">
                  {transaction.type === "deposit" ? (
                    <ArrowUpDown className="h-4 w-4 text-green-600" />
                  ) : (
                    <RefreshCw className="h-4 w-4 text-gray-600 dark:text-gray-300" />
                  )}
                </div>
                <div>
                  <div className="font-medium">
                    {transaction.type === "exchange"
                      ? `${transaction.fromCurrency} → ${transaction.toCurrency}`
                      : `${transaction.currency} ${t("deposit")}`}
                  </div>
                  <div className="text-sm text-muted-foreground">{transaction.time}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium">
                  {transaction.type === "exchange" ? transaction.fromAmount : transaction.amount}
                </div>
                <div className="text-sm text-muted-foreground">
                  {transaction.type === "exchange" && `${t("rate")}: ${transaction.rate}`}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <TransactionDetailsModal
        transaction={selectedTransaction}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <CreateWalletModal isOpen={showCreateWalletModal} onClose={() => setShowCreateWalletModal(false)} />
    </div>
  )
}
