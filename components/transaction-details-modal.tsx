"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { RefreshCw, CheckCircle, ArrowUpDown } from "lucide-react"

interface Transaction {
  id: string
  type: string
  fromCurrency?: string
  toCurrency?: string
  fromAmount?: number
  toAmount?: number
  rate?: number
  amount?: number
  currency?: string
  status: string
  date: string
  time: string
}

interface TransactionDetailsModalProps {
  transaction: Transaction | null
  isOpen: boolean
  onClose: () => void
}

export function TransactionDetailsModal({ transaction, isOpen, onClose }: TransactionDetailsModalProps) {
  if (!transaction) return null

  const getIcon = () => {
    switch (transaction.type) {
      case "exchange":
        return <RefreshCw className="h-5 w-5 text-gray-600" />
      case "deposit":
        return <ArrowUpDown className="h-5 w-5 text-green-600" />
      case "withdrawal":
        return <ArrowUpDown className="h-5 w-5 text-red-600" />
      default:
        return <CheckCircle className="h-5 w-5 text-green-600" />
    }
  }

  const getStatusColor = () => {
    switch (transaction.status.toLowerCase()) {
      case "completed":
        return "bg-green-100 text-green-700"
      case "pending":
        return "bg-orange-100 text-orange-700"
      case "failed":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            {getIcon()}
            <span>Transaction Details</span>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Transaction ID</span>
            <span className="font-medium">{transaction.id}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Status</span>
            <Badge className={getStatusColor()}>{transaction.status}</Badge>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Type</span>
            <span className="font-medium capitalize">{transaction.type}</span>
          </div>

          {transaction.type === "exchange" && (
            <>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">From</span>
                <span className="font-medium">
                  {transaction.fromAmount} {transaction.fromCurrency}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">To</span>
                <span className="font-medium">
                  {transaction.toAmount} {transaction.toCurrency}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Exchange Rate</span>
                <span className="font-medium">{transaction.rate}</span>
              </div>
            </>
          )}

          {(transaction.type === "deposit" || transaction.type === "withdrawal") && (
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Amount</span>
              <span className="font-medium">
                {transaction.type === "withdrawal" ? "-" : "+"}
                {transaction.amount} {transaction.currency}
              </span>
            </div>
          )}

          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Date</span>
            <span className="font-medium">{transaction.date}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Time</span>
            <span className="font-medium">{transaction.time}</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
