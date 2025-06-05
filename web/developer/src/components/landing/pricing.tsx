import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function Pricing() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-background flex flex-col items-center">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <Badge variant="secondary" className="p-3 text-xl">
              {content.badge}
            </Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl dark:text-white">{content.title}</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {content.subtitle}
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8 mt-12">
          {content.plans.map((plan: any, index: number) => (
            <Card
              key={index}
              className={`flex flex-col ${plan.featured ? "border-primary shadow-lg" : "border-border"}`}
            >
              <CardHeader>
                {plan.featured && <Badge className="w-fit mx-auto mb-2">Popular</Badge>}
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4 flex items-baseline justify-center">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="ml-1 text-muted-foreground">/{plan.interval}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2">
                  {plan.features.map((feature: string, i: number) => (
                    <li key={i} className="flex items-center">
                      <Check className="h-4 w-4 text-primary mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={plan.featured ? "default" : "outline"}>
                  {plan.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

const content = {
  "badge": "Pricing",
  "title": "Simple, transparent pricing",
  "subtitle": "Choose the plan that's right for your business, from startups to enterprise.",
  "plans": [
    {
      "name": "Starter",
      "description": "Perfect for small projects and startups",
      "price": "29",
      "interval": "month",
      "featured": false,
      "buttonText": "Get Started",
      "features": [
        "10,000 emails per month",
        "5,000 SMS messages per month",
        "Basic analytics",
        "Email & SMS templates",
        "24-hour support response time"
      ]
    },
    {
      "name": "Professional",
      "description": "For growing businesses with more needs",
      "price": "99",
      "interval": "month",
      "featured": true,
      "buttonText": "Get Started",
      "features": [
        "50,000 emails per month",
        "25,000 SMS messages per month",
        "Advanced analytics",
        "Custom templates",
        "Delivery optimization",
        "4-hour support response time",
        "Dedicated IP address"
      ]
    },
    {
      "name": "Enterprise",
      "description": "For large organizations with custom needs",
      "price": "499",
      "interval": "month",
      "featured": false,
      "buttonText": "Contact Sales",
      "features": [
        "Unlimited emails",
        "Unlimited SMS messages",
        "Enterprise analytics",
        "Custom integration support",
        "Dedicated account manager",
        "1-hour support response time",
        "Multiple dedicated IP addresses",
        "Service level agreement (SLA)"
      ]
    }
  ]
}
