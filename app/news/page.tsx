"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Clock, ExternalLink, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

interface NewsArticle {
  id: string
  category: string
  impact: string
  title: string
  summary: string
  time: string
  source: string
  currencies: string[]
  fullContent: string
}

export default function News() {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null)

  const newsArticles: NewsArticle[] = [
    {
      id: "1",
      category: "Central Banking",
      impact: "High Impact",
      title: "Federal Reserve Signals Potential Rate Changes in Q2",
      summary:
        "The Federal Reserve hints at possible interest rate adjustments following recent economic indicators, potentially impacting USD exchange rates.",
      time: "2 hours ago • Financial Times",
      source: "Financial Times",
      currencies: ["USD", "EUR", "GBP"],
      fullContent: `The Federal Reserve has signaled potential interest rate changes in the second quarter of 2024, following a comprehensive review of recent economic indicators. This announcement comes after months of careful analysis of inflation trends, employment data, and global economic conditions.

Key highlights from the Fed's statement:
• Interest rates may be adjusted by 0.25-0.50 basis points
• Decision will be based on upcoming employment reports
• Global economic stability remains a primary concern
• Impact on USD exchange rates expected to be significant

Market analysts predict this could lead to increased volatility in major currency pairs, particularly USD/EUR and USD/GBP. The announcement has already caused a 0.3% fluctuation in the dollar index.

The Federal Reserve emphasized that any rate changes will be data-driven and aimed at maintaining economic stability while supporting sustainable growth. Financial institutions are advised to prepare for potential market movements in the coming weeks.`,
    },
    {
      id: "2",
      category: "Monetary Policy",
      impact: "Medium Impact",
      title: "European Central Bank Maintains Steady Policy Stance",
      summary:
        "ECB officials reaffirm commitment to current monetary policy amid stable inflation rates across the eurozone.",
      time: "4 hours ago • Reuters",
      source: "Reuters",
      currencies: ["EUR", "USD"],
      fullContent: `The European Central Bank has maintained its steady monetary policy stance, with officials reaffirming their commitment to current interest rates amid stable inflation across the eurozone. This decision comes after extensive deliberation during the latest ECB meeting.

The ECB's key decisions include:
• Maintaining the main refinancing rate at current levels
• Continuing asset purchase programs as planned
• Monitoring inflation trends closely
• Supporting economic recovery across member states

ECB President Christine Lagarde emphasized that the current policy framework remains appropriate for the eurozone's economic conditions. The bank's inflation target of 2% remains achievable under current monetary conditions.

Market reaction has been largely positive, with the euro showing stability against major trading partners. The ECB's commitment to transparency and predictable policy has been well-received by financial markets and institutional investors.`,
    },
    {
      id: "3",
      category: "Market Analysis",
      impact: "High Impact",
      title: "Japanese Yen Strengthens Against Major Currencies",
      summary:
        "The yen shows significant gains following positive economic data and increased investor confidence in Japanese markets.",
      time: "6 hours ago • Bloomberg",
      source: "Bloomberg",
      currencies: ["JPY", "USD", "EUR"],
      fullContent: `The Japanese yen has demonstrated remarkable strength against major currencies, driven by positive economic data and renewed investor confidence in Japanese markets. This surge represents the most significant yen appreciation in recent months.

Factors contributing to yen strength:
• Strong GDP growth figures exceeding expectations
• Improved manufacturing output data
• Increased foreign investment in Japanese assets
• Bank of Japan's supportive monetary policy

The yen has gained 2.1% against the US dollar and 1.8% against the euro in the past 24 hours. This strength is attributed to Japan's robust economic fundamentals and the country's successful management of recent global economic challenges.

Currency traders are closely monitoring the situation, as continued yen strength could impact Japan's export competitiveness. However, economists view this as a positive sign of Japan's economic resilience and growing international confidence in the country's financial stability.`,
    },
    {
      id: "4",
      category: "Economic Data",
      impact: "Medium Impact",
      title: "UK Economic Growth Exceeds Expectations",
      summary:
        "Britain's economy shows robust growth in the latest quarter, boosting confidence in the pound sterling.",
      time: "8 hours ago • BBC Business",
      source: "BBC Business",
      currencies: ["GBP", "USD", "EUR"],
      fullContent: `The United Kingdom's economy has demonstrated robust growth in the latest quarter, significantly exceeding analyst expectations and boosting confidence in the pound sterling. The impressive economic performance has surprised markets and policymakers alike.

Key economic indicators:
• GDP growth of 0.6% quarter-over-quarter
• Manufacturing sector expansion of 1.2%
• Services sector growth of 0.8%
• Unemployment rate declining to 3.8%

The strong economic data has led to increased optimism about the UK's economic trajectory. The pound has responded positively, gaining ground against both the US dollar and the euro. Financial analysts attribute this growth to improved business confidence and increased consumer spending.

The Bank of England has noted these positive developments while maintaining a cautious outlook on future monetary policy decisions. The central bank continues to monitor inflation trends and global economic conditions as it considers future policy adjustments.`,
    },
    {
      id: "5",
      category: "Commodities",
      impact: "Medium Impact",
      title: "Canadian Dollar Faces Pressure from Oil Price Volatility",
      summary:
        "Fluctuating oil prices continue to influence the Canadian dollar's performance against major trading partners.",
      time: "12 hours ago • Globe and Mail",
      source: "Globe and Mail",
      currencies: ["CAD", "USD"],
      fullContent: `The Canadian dollar continues to face pressure from volatile oil prices, which remain a key driver of the currency's performance against major trading partners. Recent fluctuations in crude oil markets have created uncertainty for CAD traders and investors.

Oil market dynamics affecting CAD:
• WTI crude oil price volatility of ±3% daily
• OPEC production decisions impacting supply
• Global demand concerns affecting pricing
• Geopolitical tensions influencing market sentiment

The Canadian dollar's correlation with oil prices remains strong, with currency movements closely tracking crude oil futures. This relationship has intensified due to Canada's significant role as an oil exporter and the energy sector's importance to the national economy.

Bank of Canada officials have acknowledged the challenges posed by commodity price volatility while emphasizing the country's economic diversification efforts. The central bank continues to monitor global commodity markets as part of its monetary policy considerations.`,
    },
    {
      id: "6",
      category: "Global Trade",
      impact: "Low Impact",
      title: "Global Trade Tensions Ease, Currencies Stabilize",
      summary:
        "Recent diplomatic developments have led to reduced trade tensions, providing stability to major currency pairs.",
      time: "1 day ago • Wall Street Journal",
      source: "Wall Street Journal",
      currencies: ["USD", "EUR", "JPY", "GBP", "CAD"],
      fullContent: `Global trade tensions have shown signs of easing following recent diplomatic developments, providing much-needed stability to major currency pairs. This positive development has been welcomed by international markets and policymakers worldwide.

Recent diplomatic progress includes:
• Successful bilateral trade negotiations
• Reduced tariff barriers in key sectors
• Improved communication between major economies
• Commitment to multilateral trade frameworks

The easing of trade tensions has contributed to increased market stability and reduced currency volatility. Major currency pairs have shown more predictable trading patterns, benefiting both institutional and retail investors.

International monetary organizations have praised these developments, noting that reduced trade tensions support global economic growth and financial stability. The positive momentum is expected to continue as countries work toward more collaborative trade relationships.`,
    },
  ]

  if (selectedArticle) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedArticle(null)}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to News</span>
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2 mb-3">
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">{selectedArticle.category}</Badge>
              <Badge
                className={
                  selectedArticle.impact === "High Impact"
                    ? "bg-red-500 text-white hover:bg-red-500"
                    : "bg-orange-100 text-orange-700 hover:bg-orange-100"
                }
              >
                {selectedArticle.impact}
              </Badge>
            </div>
            <CardTitle className="text-2xl leading-tight mb-4">{selectedArticle.title}</CardTitle>
            <div className="flex items-center text-sm text-muted-foreground mb-4">
              <Clock className="h-4 w-4 mr-2" />
              <span>{selectedArticle.time}</span>
            </div>
            <div className="flex space-x-2">
              {selectedArticle.currencies.map((currency) => (
                <Badge key={currency} variant="outline" className="text-xs bg-gray-100">
                  {currency}
                </Badge>
              ))}
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose max-w-none">
              {selectedArticle.fullContent.split("\n").map((paragraph, index) => (
                <p key={index} className="mb-4 text-muted-foreground leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-left">Financial News</h1>
        <p className="text-muted-foreground mt-2 text-left">Stay updated with the latest market developments</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center space-y-0">
          <TrendingUp className="h-5 w-5 mr-2" />
          <CardTitle>Market Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <div className="text-sm text-muted-foreground">Markets Trending</div>
              <div className="text-2xl font-bold text-green-600">Positive</div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <div className="text-sm text-muted-foreground">Active News</div>
              <div className="text-2xl font-bold text-blue-600">{newsArticles.length}</div>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg text-center">
              <div className="text-sm text-muted-foreground">High Impact</div>
              <div className="text-2xl font-bold text-orange-600">
                {newsArticles.filter((article) => article.impact === "High Impact").length}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {newsArticles.map((article) => (
          <Card key={article.id} className="relative">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">{article.category}</Badge>
                  <Badge
                    className={
                      article.impact === "High Impact"
                        ? "bg-red-500 text-white hover:bg-red-500"
                        : "bg-orange-100 text-orange-700 hover:bg-orange-100"
                    }
                  >
                    {article.impact}
                  </Badge>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelectedArticle(article)}>
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
              <CardTitle className="text-lg leading-tight">{article.title}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-muted-foreground text-sm mb-4">{article.summary}</p>
              <div className="flex items-center text-xs text-muted-foreground mb-3">
                <Clock className="h-3 w-3 mr-1" />
                <span>{article.time}</span>
              </div>
              <div className="flex space-x-1">
                {article.currencies.map((currency) => (
                  <Badge key={currency} variant="outline" className="text-xs bg-gray-100">
                    {currency}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
