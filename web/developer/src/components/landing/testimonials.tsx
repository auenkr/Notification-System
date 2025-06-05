import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Quote } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-muted/30 flex flex-col items-center">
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
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-12">
          {content.testimonials.map((testimonial: any, index: number) => (
            <Card key={index} className="text-left">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <Quote className="h-8 w-8 text-muted-foreground/50" />
                </div>
                <p className="text-muted-foreground">{testimonial.quote}</p>
              </CardContent>
              <CardFooter className="flex items-center gap-4 border-t px-6 py-4">
                <Avatar>
                  <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                  <AvatarFallback>
                    {testimonial.name
                      .split(" ")
                      .map((n: string) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

const content = {
  "badge": "Testimonials",
  "title": "Trusted by innovative companies",
  "subtitle": "See what our customers are saying about our notification platform.",
  "testimonials": [
    {
      "quote": "We switched to this platform and saw our delivery rates improve by 25% and customer engagement increase by 40%. The dual SMS and email capabilities have been a game-changer for our business.",
      "name": "Sarah Johnson",
      "title": "CTO at TechStart",
      "avatar": "/placeholder.svg?height=100&width=100"
    },
    {
      "quote": "The analytics and reporting features have helped us optimize our notification strategy. We're now sending fewer messages but getting better results.",
      "name": "Michael Chen",
      "title": "Head of Product at GrowthApp",
      "avatar": "/placeholder.svg?height=100&width=100"
    },
    {
      "quote": "Integration was seamless, and the support team was incredibly helpful. We were up and running in less than a day, and our customers love the improved communication.",
      "name": "Jessica Williams",
      "title": "Engineering Lead at ShopNow",
      "avatar": "/placeholder.svg?height=100&width=100"
    }
  ]
}
