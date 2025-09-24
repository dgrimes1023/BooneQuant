import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Day Trader",
    content:
      "Boone Quant has completely transformed my trading approach. The AI insights are incredibly accurate, and I've seen a 40% improvement in my win rate.",
    rating: 5,
  },
  {
    name: "Michael Rodriguez",
    role: "Portfolio Manager",
    content:
      "The automated scanning feature saves me hours every day. I can focus on strategy while the AI handles the heavy lifting of market analysis.",
    rating: 5,
  },
  {
    name: "Emily Johnson",
    role: "Crypto Trader",
    content:
      "Finally, a platform that understands both traditional and crypto markets. The 24/7 monitoring gives me peace of mind and better returns.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Trusted by traders worldwide
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Join thousands of traders who have elevated their performance with Boone Quant.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <blockquote className="text-sm text-muted-foreground mb-4">"{testimonial.content}"</blockquote>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
