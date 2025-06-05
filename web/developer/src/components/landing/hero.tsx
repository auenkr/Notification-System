import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="w-full py-12 md:py-24 bg-gradient-to-b from-background to-muted/30 flex flex-col items-center">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">{content.title}</h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">{content.subtitle}</p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg" className="px-8">
                <Link href={content.primaryButtonLink}>{content.primaryButtonText}</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="px-8">
                <Link href={content.secondaryButtonLink}>{content.secondaryButtonText}</Link>
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative w-full h-[350px] md:h-[400px] lg:h-[500px]">
              <Image
                src={content.image || "/placeholder.svg"}
                alt={content.imageAlt}
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const content = {
  title: "Powerful Notifications for Modern Applications",
  subtitle: "A unified platform for sending SMS and email notifications with powerful delivery, analytics, and management tools.",
  primaryButtonText: "Get Started",
  primaryButtonLink: "/auth/signup",
  secondaryButtonText: "View Demo",
  secondaryButtonLink: "/demo",
  image: "/hero.png",
  imageAlt: "Notification system dashboard"
}
