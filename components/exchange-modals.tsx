"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { CheckCircle, AlertCircle } from "lucide-react"

interface ExchangeSuccessModalProps {
  isOpen: boolean
  onClose: () => void
  fromAmount: string
  fromCurrency: string
  toAmount: string
  toCurrency: string
  rate: string
}

interface ExchangeErrorModalProps {
  isOpen: boolean
  onClose: () => void
  errorMessage: string
}

export function ExchangeSuccessModal({
  isOpen,
  onClose,
  fromAmount,
  fromCurrency,
  toAmount,
  toCurrency,
  rate,
}: ExchangeSuccessModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 text-green-600">
            <CheckCircle className="h-5 w-5" />
            <span>Exchange Successful!</span>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="text-center py-4">
            <div className="text-lg font-semibold">
              {fromAmount} {fromCurrency} → {toAmount} {toCurrency}
            </div>
            <div className="text-sm text-muted-foreground mt-2">Exchange rate: {rate}</div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">You paid</span>
              <span className="font-medium">
                {fromAmount} {fromCurrency}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">You received</span>
              <span className="font-medium">
                {toAmount} {toCurrency}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Fee</span>
              <span className="font-medium text-green-600">Free</span>
            </div>
          </div>

          <Button onClick={onClose} className="w-full">
            Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function ExchangeErrorModal({ isOpen, onClose, errorMessage }: ExchangeErrorModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 text-red-600">
            <AlertCircle className="h-5 w-5" />
            <span>Exchange Error</span>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="text-center py-4">
            <p className="text-muted-foreground">{errorMessage}</p>
          </div>
          <Button onClick={onClose} className="w-full">
            Try Again
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
