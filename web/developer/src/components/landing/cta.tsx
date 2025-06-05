import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Cta() {
  return (
    <section id="cta" className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground flex flex-col items-center">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">{content.title}</h2>
            <p className="mx-auto max-w-[700px] text-primary-foreground/80 md:text-xl">{content.subtitle}</p>
          </div>
          <div className="flex flex-col gap-2 min-[400px]:flex-row">
            <Button asChild size="lg" variant="secondary" className="px-8">
              <Link href={content.primaryButtonLink}>{content.primaryButtonText}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 px-8 border-2"
            >
              <Link href={content.secondaryButtonLink}>{content.secondaryButtonText}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const content = {
  "title": "Ready to transform your notifications?",
  "subtitle": "Join thousands of companies that trust our platform for their critical communications.",
  "primaryButtonText": "Start Free Trial",
  "primaryButtonLink": "/signup",
  "secondaryButtonText": "Talk to Sales",
  "secondaryButtonLink": "/contact"
}
