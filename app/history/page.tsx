"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Search, Download, RefreshCw, Filter, ArrowUpDown, CheckCircle } from "lucide-react"
import { TransactionDetailsModal } from "@/components/transaction-details-modal"

export default function History() {
  const [selectedTransaction, setSelectedTransaction] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState("all-types")
  const [selectedCurrency, setSelectedCurrency] = useState("all-currencies")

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
      time: "1:30:00 PM",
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
      time: "11:15:00 AM",
    },
    {
      id: "TXN003",
      type: "deposit",
      currency: "USD",
      amount: 5000,
      status: "Completed",
      date: "1/14/2024",
      time: "7:45:00 PM",
    },
    {
      id: "TXN004",
      type: "exchange",
      fromCurrency: "EUR",
      toCurrency: "JPY",
      fromAmount: 200,
      toAmount: 24090,
      rate: 120.45,
      status: "Completed",
      date: "1/14/2024",
      time: "5:20:00 PM",
    },
    {
      id: "TXN005",
      type: "withdrawal",
      currency: "USD",
      amount: 1500,
      status: "Pending",
      date: "1/14/2024",
      time: "3:10:00 PM",
    },
    {
      id: "TXN006",
      type: "exchange",
      fromCurrency: "USD",
      toCurrency: "CAD",
      fromAmount: 800,
      toAmount: 1040,
      rate: 1.3,
      status: "Completed",
      date: "1/13/2024",
      time: "12:30:00 PM",
    },
  ]

  const filteredTransactions = transactions.filter((transaction) => {
    // Search filter
    const matchesSearch =
      searchTerm === "" ||
      transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (transaction.fromCurrency && transaction.fromCurrency.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (transaction.toCurrency && transaction.toCurrency.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (transaction.currency && transaction.currency.toLowerCase().includes(searchTerm.toLowerCase()))

    // Type filter
    const matchesType = selectedType === "all-types" || transaction.type === selectedType

    // Currency filter
    const matchesCurrency =
      selectedCurrency === "all-currencies" ||
      transaction.fromCurrency === selectedCurrency.toUpperCase() ||
      transaction.toCurrency === selectedCurrency.toUpperCase() ||
      transaction.currency === selectedCurrency.toUpperCase()

    return matchesSearch && matchesType && matchesCurrency
  })

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedType("all-types")
    setSelectedCurrency("all-currencies")
  }

  const handleTransactionClick = (transaction: any) => {
    setSelectedTransaction(transaction)
    setIsModalOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Transaction History</h1>
          <p className="text-muted-foreground mt-2">View and manage your exchange history</p>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search transactions..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-types">All Types</SelectItem>
                <SelectItem value="exchange">Exchange</SelectItem>
                <SelectItem value="deposit">Deposit</SelectItem>
                <SelectItem value="withdrawal">Withdrawal</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Currencies" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-currencies">All Currencies</SelectItem>
                <SelectItem value="usd">USD</SelectItem>
                <SelectItem value="eur">EUR</SelectItem>
                <SelectItem value="gbp">GBP</SelectItem>
                <SelectItem value="jpy">JPY</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={clearFilters}>
              <Filter className="h-4 w-4 mr-2" />
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <p className="text-sm text-muted-foreground">
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => handleTransactionClick(transaction)}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    {transaction.type === "deposit" ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : transaction.type === "withdrawal" ? (
                      <ArrowUpDown className="h-4 w-4 text-red-600" />
                    ) : (
                      <RefreshCw className="h-4 w-4 text-gray-600" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium">{transaction.id}</div>
                    <Badge
                      className={
                        transaction.status === "Completed"
                          ? "bg-green-100 text-green-700 hover:bg-green-100"
                          : transaction.status === "Pending"
                            ? "bg-orange-100 text-orange-700 hover:bg-orange-100"
                            : "bg-red-100 text-red-700 hover:bg-red-100"
                      }
                    >
                      {transaction.status}
                    </Badge>
                    <div className="text-sm text-muted-foreground mt-1">
                      {transaction.type === "exchange"
                        ? "Currency exchange"
                        : transaction.type === "deposit"
                          ? "Initial wallet funding"
                          : "Wallet withdrawal"}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {transaction.date}, {transaction.time}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium">
                    {transaction.type === "exchange"
                      ? `${transaction.fromAmount} ${transaction.fromCurrency} → ${transaction.toAmount} ${transaction.toCurrency}`
                      : `${transaction.type === "withdrawal" ? "-" : "+"}${transaction.amount} ${transaction.currency}`}
                  </div>
                  {transaction.type === "exchange" && (
                    <div className="text-sm text-muted-foreground">Rate: {transaction.rate}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <TransactionDetailsModal
        transaction={selectedTransaction}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}
