import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, BarChart3, Zap, Monitor } from "lucide-react"

const steps = [
  {
    step: "01",
    icon: Search,
    title: "Scan",
    description:
      "Our AI continuously monitors thousands of assets, filtering opportunities based on your custom rules and market conditions.",
  },
  {
    step: "02",
    icon: BarChart3,
    title: "Analyze",
    description:
      "Advanced algorithms analyze technical patterns, fundamental data, and market sentiment to score each opportunity.",
  },
  {
    step: "03",
    icon: Zap,
    title: "Execute",
    description:
      "Automated systems execute trades based on your strategy parameters, with precise timing and risk management.",
  },
  {
    step: "04",
    icon: Monitor,
    title: "Monitor",
    description:
      "Real-time portfolio tracking and performance analytics help you optimize your strategies and maximize returns.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            How Boone Quant Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Four simple steps to transform your trading approach with AI-powered insights.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-6xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Card key={index} className="relative text-center">
                <CardHeader className="pb-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                    {step.step}
                  </div>
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-6">{step.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
