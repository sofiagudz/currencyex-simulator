// Currency conversion rates (mock data - in real app would come from API)
const exchangeRates = {
  usd: 1,
  eur: 0.85,
  gbp: 0.72,
  jpy: 120.45,
  cad: 1.3,
}

const currencySymbols = {
  usd: "$",
  eur: "€",
  gbp: "£",
  jpy: "¥",
  cad: "C$",
}

export function convertCurrency(amount: number, fromCurrency: string, toCurrency: string): number {
  const fromRate = exchangeRates[fromCurrency.toLowerCase() as keyof typeof exchangeRates] || 1
  const toRate = exchangeRates[toCurrency.toLowerCase() as keyof typeof exchangeRates] || 1

  // Convert to USD first, then to target currency
  const usdAmount = amount / fromRate
  return usdAmount * toRate
}

export function getCurrencySymbol(currency: string): string {
  return currencySymbols[currency.toLowerCase() as keyof typeof currencySymbols] || "$"
}

export function formatCurrency(amount: number, currency: string): string {
  const symbol = getCurrencySymbol(currency)
  return `${symbol}${amount.toLocaleString()}`
}
