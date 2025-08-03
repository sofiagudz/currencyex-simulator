"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowUpDown, RefreshCw } from "lucide-react"
import { ExchangeSuccessModal, ExchangeErrorModal } from "@/components/exchange-modals"

export default function Exchange() {
  const [fromAmount, setFromAmount] = useState("0.00")
  const [toAmount, setToAmount] = useState("0.00")
  const [fromCurrency, setFromCurrency] = useState("USD")
  const [toCurrency, setToCurrency] = useState("EUR")
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [showErrorModal, setShowErrorModal] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [balanceError, setBalanceError] = useState("")
  const [availableBalance, setAvailableBalance] = useState({
    USD: 10000,
    EUR: 8500.5,
    GBP: 7200.75,
    JPY: 1200000,
    CAD: 12500.25,
  })

  const handleAmountChange = (value: string) => {
    setFromAmount(value)
    setBalanceError("")

    if (value && Number.parseFloat(value) > 0) {
      const currentBalance = availableBalance[fromCurrency as keyof typeof availableBalance]

      if (Number.parseFloat(value) > currentBalance) {
        setBalanceError(`Insufficient balance. Available: ${currentBalance} ${fromCurrency}`)
      }

      const rate = 0.85 // Mock rate
      setToAmount((Number.parseFloat(value) * rate).toFixed(2))
    } else {
      setToAmount("0.00")
    }
  }

  const handleExchange = () => {
    const amount = Number.parseFloat(fromAmount)
    const currentBalance = availableBalance[fromCurrency as keyof typeof availableBalance]

    // Validation
    if (!fromAmount || fromAmount === "0.00" || amount <= 0) {
      setErrorMessage("Please enter a valid amount to exchange")
      setShowErrorModal(true)
      return
    }

    if (fromCurrency === toCurrency) {
      setErrorMessage("Please select different currencies for exchange")
      setShowErrorModal(true)
      return
    }

    if (amount > currentBalance) {
      setErrorMessage(`Insufficient balance. You have ${currentBalance} ${fromCurrency} available.`)
      setShowErrorModal(true)
      return
    }

    // Calculate exchange and update balances
    const rate = 0.85 // Mock rate
    const calculatedAmount = (amount * rate).toFixed(2)
    setToAmount(calculatedAmount)

    // Update balances
    setAvailableBalance((prev) => ({
      ...prev,
      [fromCurrency]: prev[fromCurrency as keyof typeof prev] - amount,
      [toCurrency]: prev[toCurrency as keyof typeof prev] + Number.parseFloat(calculatedAmount),
    }))

    // Show success modal
    setShowSuccessModal(true)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-left">Currency Exchange</h1>
        <p className="text-muted-foreground mt-2 text-left">Exchange between your virtual wallets</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Exchange Currencies</CardTitle>
              <p className="text-sm text-muted-foreground">Convert between your available currencies</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="from-currency">From</Label>
                  <div className="flex space-x-2 mt-2">
                    <Select
                      value={fromCurrency}
                      onValueChange={(value) => {
                        setFromCurrency(value)
                        setBalanceError("")
                        handleAmountChange(fromAmount)
                      }}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="GBP">GBP</SelectItem>
                        <SelectItem value="JPY">JPY</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      value={fromAmount}
                      onChange={(e) => handleAmountChange(e.target.value)}
                      placeholder="0.00"
                      className="flex-1"
                      type="number"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Available: {availableBalance[fromCurrency as keyof typeof availableBalance].toLocaleString()}{" "}
                    {fromCurrency}
                  </p>
                  {balanceError && <p className="text-xs text-red-600 mt-1">{balanceError}</p>}
                </div>

                <div className="flex justify-center">
                  <Button variant="outline" size="icon" className="rounded-full bg-transparent">
                    <ArrowUpDown className="h-4 w-4" />
                  </Button>
                </div>

                <div>
                  <Label htmlFor="to-currency">To</Label>
                  <div className="flex space-x-2 mt-2">
                    <Select value={toCurrency} onValueChange={setToCurrency}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="GBP">GBP</SelectItem>
                        <SelectItem value="JPY">JPY</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input value={toAmount} readOnly placeholder="0.00" className="flex-1 bg-gray-50" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Available: 8,500.5 EUR</p>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Exchange Rate</div>
                    <div className="text-sm text-muted-foreground">Last updated: 2 minutes ago</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-lg flex items-center">
                      1 USD = 0.85 EUR
                      <Button variant="ghost" size="sm" className="ml-2">
                        <RefreshCw className="h-4 w-4" />
                        Refresh
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <Button className="w-full" size="lg" onClick={handleExchange}>
                Exchange {fromAmount} {fromCurrency} for {toAmount} {toCurrency}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Exchange Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">You pay</span>
                <span className="font-medium">
                  {fromAmount} {fromCurrency}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">You receive</span>
                <span className="font-medium">
                  {toAmount} {toCurrency}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Exchange rate</span>
                <span className="font-medium">0.85</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Fee</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Market Trends</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">USD/EUR</span>
                <span className="text-sm text-green-600">+0.12%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">USD/GBP</span>
                <span className="text-sm text-green-600">+0.08%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">USD/JPY</span>
                <span className="text-sm text-green-600">+1.25%</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <ExchangeSuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        fromAmount={fromAmount}
        fromCurrency={fromCurrency}
        toAmount={toAmount}
        toCurrency={toCurrency}
        rate="0.85"
      />

      <ExchangeErrorModal
        isOpen={showErrorModal}
        onClose={() => setShowErrorModal(false)}
        errorMessage={errorMessage}
      />
    </div>
  )
}
