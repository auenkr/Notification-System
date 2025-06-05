import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, MessageSquare, Zap, Globe, Shield, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function Features() {
  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-white flex flex-col items-center">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <Badge variant="secondary" className="p-3 text-xl">
              {content.badge}
            </Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl dark:text-black">{content.title}</h2>
            <p className="max-w-[900px] text-gray-700 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {content.subtitle}fdsfd
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-12">
          {content.features.map((feature: any, index: number) => (
            <Card key={index} className="border-2 border-muted">
              <CardHeader>
                <div className="p-2">{iconMap[feature.icon]}</div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

const iconMap: Record<string, React.ReactNode> = {
  mail: <Mail className="h-10 w-10 text-primary" />,
  message: <MessageSquare className="h-10 w-10 text-primary" />,
  zap: <Zap className="h-10 w-10 text-primary" />,
  globe: <Globe className="h-10 w-10 text-primary" />,
  shield: <Shield className="h-10 w-10 text-primary" />,
  clock: <Clock className="h-10 w-10 text-primary" />,
}

const content = {
  "badge": "Features",
  "title": "Everything you need for powerful notifications",
  "subtitle": "Our platform provides all the tools you need to send, track, and optimize your SMS and email communications.",
  "features": [
    {
      "icon": "mail",
      "title": "Email Notifications",
      "description": "Reliable email delivery",
      "content": "Send transactional and marketing emails with high deliverability rates and detailed analytics."
    },
    {
      "icon": "message",
      "title": "SMS Notifications",
      "description": "Global SMS coverage",
      "content": "Reach customers instantly with SMS notifications that have global coverage and localized sending capabilities."
    },
    {
      "icon": "zap",
      "title": "Real-time Delivery",
      "description": "Instant notifications",
      "content": "Our infrastructure ensures your messages are delivered in real-time with minimal latency."
    },
    {
      "icon": "globe",
      "title": "Global Scale",
      "description": "Worldwide coverage",
      "content": "Send notifications to users anywhere in the world with our globally distributed infrastructure."
    },
    {
      "icon": "shield",
      "title": "Security & Compliance",
      "description": "Enterprise-grade security",
      "content": "GDPR, HIPAA, and SOC 2 compliant with end-to-end encryption for all your sensitive data."
    },
    {
      "icon": "clock",
      "title": "Scheduled Delivery",
      "description": "Send at the perfect time",
      "content": "Schedule notifications to be sent at the optimal time for maximum engagement."
    }
  ]
}