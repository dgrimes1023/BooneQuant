import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Scan, Brain, Zap, Shield } from "lucide-react"

const features = [
  {
    icon: Scan,
    title: "Real-Time Market Scanning",
    description:
      "Advanced algorithms continuously scan thousands of stocks and crypto assets, identifying opportunities based on your custom criteria.",
  },
  {
    icon: Brain,
    title: "AI-Assisted Insights",
    description:
      "Machine learning models analyze market patterns, news sentiment, and technical indicators to provide intelligent trading recommendations.",
  },
  {
    icon: Zap,
    title: "Automated Trading Strategies",
    description:
      "Deploy sophisticated trading bots that execute your strategies 24/7, with built-in risk management and position sizing.",
  },
  {
    icon: Shield,
    title: "Paper & Live Trading",
    description:
      "Test your strategies risk-free with paper trading, then seamlessly transition to live markets when you're ready.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Everything you need to trade smarter
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Powerful tools and AI-driven insights to give you the edge in today's markets.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {features.map((feature, index) => (
              <Card key={index} className="relative overflow-hidden">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-7">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
