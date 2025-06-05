import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 flex flex-col items-center">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <Badge variant="secondary" className="p-3 text-xl">
              {content.badge}
            </Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl dark:text-black">{content.title}</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {content.subtitle}
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl gap-6 items-center mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Integration Steps</CardTitle>
              <CardDescription>Follow these simple steps to get started</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {content.steps.map((step: any, index: number) => (
                <div key={index}>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                  {index < content.steps.length - 1 && <Separator className="my-4" />}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

const content = {
  "badge": "How It Works",
  "title": "Simple integration, powerful results",
  "subtitle": "Get up and running with our notification system in minutes, not days.",
  "image": "/placeholder.svg?height=500&width=500",
  "imageAlt": "Notification system workflow diagram",
  "steps": [
    {
      "title": "1. Sign up and get API keys",
      "description": "Create an account and get your API keys to start integrating with our platform."
    },
    {
      "title": "2. Integrate with our SDK",
      "description": "Use our SDK for your preferred language to easily integrate notifications into your application."
    },
    {
      "title": "3. Configure your templates",
      "description": "Create reusable templates for your emails and SMS messages with dynamic content."
    },
    {
      "title": "4. Set up delivery rules",
      "description": "Configure when and how your notifications are sent based on user preferences and behavior."
    },
    {
      "title": "5. Monitor and optimize",
      "description": "Track delivery, open rates, and engagement to optimize your notification strategy."
    }
  ]
}
