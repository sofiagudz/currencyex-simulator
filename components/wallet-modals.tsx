"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface CreateWalletModalProps {
  isOpen: boolean
  onClose: () => void
}

interface DepositWithdrawModalProps {
  isOpen: boolean
  onClose: () => void
  type: "deposit" | "withdraw"
  currency: string
  onBalanceUpdate?: (currency: string, amount: number, type: "deposit" | "withdraw") => void
}

export function CreateWalletModal({ isOpen, onClose }: CreateWalletModalProps) {
  const [currency, setCurrency] = useState("")
  const [walletName, setWalletName] = useState("")

  const handleCreate = () => {
    // Handle wallet creation logic here
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Wallet</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="wallet-name">Wallet Name</Label>
            <Input
              id="wallet-name"
              value={walletName}
              onChange={(e) => setWalletName(e.target.value)}
              placeholder="Enter wallet name"
              className="mt-3"
            />
          </div>

          <div>
            <Label htmlFor="currency">Currency</Label>
            <Select value={currency} onValueChange={setCurrency} className="mt-3">
              <SelectTrigger>
                <SelectValue placeholder="Select currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD - US Dollar</SelectItem>
                <SelectItem value="EUR">EUR - Euro</SelectItem>
                <SelectItem value="GBP">GBP - British Pound</SelectItem>
                <SelectItem value="JPY">JPY - Japanese Yen</SelectItem>
                <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                <SelectItem value="AUD">AUD - Australian Dollar</SelectItem>
                <SelectItem value="CHF">CHF - Swiss Franc</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex space-x-2">
            <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleCreate} className="flex-1">
              Create Wallet
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function DepositWithdrawModal({ isOpen, onClose, type, currency, onBalanceUpdate }: DepositWithdrawModalProps) {
  const [amount, setAmount] = useState("")

  const handleSubmit = () => {
    const numAmount = Number.parseFloat(amount)
    if (numAmount > 0 && onBalanceUpdate) {
      onBalanceUpdate(currency, numAmount, type)
    }
    setAmount("")
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {type === "deposit" ? "Deposit" : "Withdraw"} {currency}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="amount">Amount</Label>
            <Input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="mt-3"
            />
          </div>

          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="text-sm text-muted-foreground">
              Available balance:{" "}
              {currency === "USD"
                ? "$10,000"
                : currency === "EUR"
                  ? "€8,500.5"
                  : currency === "GBP"
                    ? "£7,200.75"
                    : currency === "JPY"
                      ? "¥1,200,000"
                      : "C$12,500.25"}
            </div>
          </div>

          <div className="flex space-x-2">
            <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="flex-1">
              {type === "deposit" ? "Deposit" : "Withdraw"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
