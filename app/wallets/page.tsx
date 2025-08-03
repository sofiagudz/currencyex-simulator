"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, EyeOff, Eye, Settings, CheckCircle, X } from "lucide-react"
import { CreateWalletModal, DepositWithdrawModal } from "@/components/wallet-modals"
import { convertCurrency, formatCurrency } from "@/utils/currency"

interface Notification {
  id: string
  type: "success" | "error"
  message: string
}

export default function Wallets() {
  const [balancesHidden, setBalancesHidden] = useState(false)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showDepositModal, setShowDepositModal] = useState(false)
  const [showWithdrawModal, setShowWithdrawModal] = useState(false)
  const [selectedCurrency, setSelectedCurrency] = useState("")
  const [defaultCurrency, setDefaultCurrency] = useState("usd")
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [walletBalances, setWalletBalances] = useState({
    USD: { amount: 10000, symbol: "$" },
    EUR: { amount: 8500.5, symbol: "€" },
    GBP: { amount: 7200.75, symbol: "£" },
    JPY: { amount: 1200000, symbol: "¥" },
    CAD: { amount: 12500.25, symbol: "C$" },
  })

  // Load default currency from preferences
  useEffect(() => {
    const savedPreferences = localStorage.getItem("userPreferences")
    if (savedPreferences) {
      const preferences = JSON.parse(savedPreferences)
      setDefaultCurrency(preferences.currency || "usd")
    }
  }, [])

  const addNotification = (type: "success" | "error", message: string) => {
    const id = Date.now().toString()
    setNotifications((prev) => [...prev, { id, type, message }])

    // Auto remove notification after 5 seconds
    setTimeout(() => {
      setNotifications((prev) => prev.filter((notif) => notif.id !== id))
    }, 5000)
  }

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
  }

  const handleDeposit = (currency: string) => {
    setSelectedCurrency(currency)
    setShowDepositModal(true)
  }

  const handleWithdraw = (currency: string) => {
    setSelectedCurrency(currency)
    setShowWithdrawModal(true)
  }

  const handleBalanceUpdate = (currency: string, amount: number, type: "deposit" | "withdraw") => {
    setWalletBalances((prev) => ({
      ...prev,
      [currency]: {
        ...prev[currency as keyof typeof prev],
        amount:
          type === "deposit"
            ? prev[currency as keyof typeof prev].amount + amount
            : prev[currency as keyof typeof prev].amount - amount,
      },
    }))

    // Add notification
    const action = type === "deposit" ? "deposited" : "withdrew"
    const symbol = walletBalances[currency as keyof typeof walletBalances].symbol
    addNotification("success", `Successfully ${action} ${symbol}${amount.toLocaleString()} ${currency}`)
  }

  // Calculate total portfolio value in default currency
  const calculateTotalValue = () => {
    let totalUSD = 0
    Object.entries(walletBalances).forEach(([currency, data]) => {
      const usdValue = convertCurrency(data.amount, currency.toLowerCase(), "usd")
      totalUSD += usdValue
    })
    return convertCurrency(totalUSD, "usd", defaultCurrency)
  }

  const wallets = [
    {
      currency: "USD",
      symbol: "$",
      amount: walletBalances.USD.amount.toLocaleString(),
      change: "+2.5%",
      positive: true,
    },
    {
      currency: "EUR",
      symbol: "€",
      amount: walletBalances.EUR.amount.toLocaleString(),
      change: "-1.2%",
      positive: false,
    },
    {
      currency: "GBP",
      symbol: "£",
      amount: walletBalances.GBP.amount.toLocaleString(),
      change: "+0.8%",
      positive: true,
    },
    {
      currency: "JPY",
      symbol: "¥",
      amount: walletBalances.JPY.amount.toLocaleString(),
      change: "+1.5%",
      positive: true,
    },
    {
      currency: "CAD",
      symbol: "C$",
      amount: walletBalances.CAD.amount.toLocaleString(),
      change: "-0.3%",
      positive: false,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="fixed top-4 right-4 z-50 space-y-2">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`flex items-center justify-between p-4 rounded-lg shadow-lg border max-w-md ${
                notification.type === "success"
                  ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800/30 text-green-800 dark:text-green-200"
                  : "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800/30 text-red-800 dark:text-red-200"
              }`}
            >
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5" />
                <span className="text-sm font-medium">{notification.message}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeNotification(notification.id)}
                className="h-6 w-6 p-0 hover:bg-transparent"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Wallet Management</h1>
          <p className="text-muted-foreground mt-2">Manage your virtual currency wallets</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={() => setBalancesHidden(!balancesHidden)}>
            {balancesHidden ? <Eye className="h-4 w-4 mr-2" /> : <EyeOff className="h-4 w-4 mr-2" />}
            {balancesHidden ? "Show Balances" : "Hide Balances"}
          </Button>
          <Button onClick={() => setShowCreateModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Wallet
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Portfolio Overview</CardTitle>
          <p className="text-sm text-muted-foreground">Your total portfolio value across all wallets</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <div className="text-sm text-muted-foreground">Total Value</div>
              <div className="text-2xl font-bold text-blue-600">
                {balancesHidden ? "••••••" : formatCurrency(calculateTotalValue(), defaultCurrency)}
              </div>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <div className="text-sm text-muted-foreground">Active Wallets</div>
              <div className="text-2xl font-bold text-green-600">5</div>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
              <div className="text-sm text-muted-foreground">Best Performer</div>
              <div className="text-2xl font-bold text-purple-600">USD</div>
            </div>
            <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
              <div className="text-sm text-muted-foreground">Monthly Change</div>
              <div className="text-2xl font-bold text-orange-600">+2.1%</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {wallets.map((wallet) => (
          <Card key={wallet.currency}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {wallet.currency}
                </div>
                <div>
                  <CardTitle className="text-lg">{wallet.currency}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {wallet.currency === "USD"
                      ? "US Dollar"
                      : wallet.currency === "EUR"
                        ? "Euro"
                        : wallet.currency === "GBP"
                          ? "British Pound"
                          : wallet.currency === "JPY"
                            ? "Japanese Yen"
                            : "Canadian Dollar"}{" "}
                    Wallet
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="text-2xl font-bold">
                    {balancesHidden ? "••••••" : `${wallet.symbol}${wallet.amount}`}
                  </div>
                  <div className={`text-sm ${wallet.positive ? "text-green-600" : "text-red-600"}`}>
                    {wallet.change}
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  Active • Created: 2024-01-0{wallets.indexOf(wallet) + 1}
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" className="flex-1" onClick={() => handleDeposit(wallet.currency)}>
                    Deposit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 bg-transparent"
                    onClick={() => handleWithdraw(wallet.currency)}
                  >
                    Withdraw
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <CreateWalletModal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} />

      <DepositWithdrawModal
        isOpen={showDepositModal}
        onClose={() => setShowDepositModal(false)}
        type="deposit"
        currency={selectedCurrency}
        onBalanceUpdate={handleBalanceUpdate}
      />

      <DepositWithdrawModal
        isOpen={showWithdrawModal}
        onClose={() => setShowWithdrawModal(false)}
        type="withdraw"
        currency={selectedCurrency}
        onBalanceUpdate={handleBalanceUpdate}
      />
    </div>
  )
}
